import { installRootCA } from './actions/loginToOs'
import { configYaml } from './fileModels/configYaml'
import { i18n } from './i18n'
import { uiHostId, uiInterfaceId } from './interfaces'
import { sdk } from './sdk'
import {
  BUNDLE_URL,
  bundlePath,
  dashboardPort,
  dataDir,
  mainMounts,
} from './utils'

// Probe Hermes' own provider resolver — exit 0 iff a usable LLM provider is
// configured (it raises otherwise). Run with the venv python so hermes_cli is
// importable; it reads config.yaml via HERMES_HOME plus the .env we load here.
const PROVIDER_PROBE = `from dotenv import load_dotenv
from hermes_cli.runtime_provider import resolve_runtime_provider
load_dotenv("${dataDir}/.env")
resolve_runtime_provider()
`

// The runtime lock: only a live gateway holds it.
const GATEWAY_PROBE = `import os, sys
os.environ.setdefault("HERMES_HOME", "${dataDir}")
from gateway.status import is_gateway_runtime_lock_active
sys.exit(0 if is_gateway_runtime_lock_active() else 1)
`

// StartOS supervises each daemon directly, but the Hermes daemons themselves
// launch session/tool subprocess trees. Make the daemon boundary a Linux child
// subreaper so descendants orphaned by a completed or interrupted session are
// adopted and waited for here instead of accumulating as zombies under the
// container's launch-init. `-g` forwards signals to the Hermes daemon's child
// process group, preserving clean StartOS stop/restart behavior. Adopted
// descendants which created a separate session are still reaped when they
// exit, but are not implied to receive that group signal.
const withSubreaper = (
  command: [string, ...string[]],
): [string, ...string[]] => ['tini', '-s', '-g', '--', ...command]

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Hermes Agent!'))

  // Re-run main when the managed skills wiring changes. The dashboard password
  // needs no watch here: Set Dashboard Password is `only-stopped`, so the new
  // hash is always in place before the dashboard process next reads it.
  await configYaml.read((c) => c.skills?.external_dirs).const(effects)

  // The dashboard's own LXC-bridge (lxcbr0) URL for the `ui` interface. The map
  // fn returns just the resolved URL, so `.const()` re-runs `main` only if it changes.
  const uiUrl = await sdk.host
    .getOwn(effects, uiHostId, (host) => {
      const iface = Object.values(host?.bindings ?? {})
        .flatMap((b) => Object.values(b.interfaces))
        .find((i) => i.id === uiInterfaceId)
      return iface
        ? iface.addressInfo
            .filter({ kind: 'bridge', predicate: (h) => !h.ssl })
            .format('urlstring')[0]
        : undefined
    })
    .const()

  const statusUrl = uiUrl && `${uiUrl}/api/status`

  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'hermes-agent' },
    mainMounts(),
    'hermes-sub',
  )

  // StartOS re-runs main when a grant changes. Each workspace is optional:
  // an offline drive must not block the dashboard or other folders.
  const grants = await sdk.getSharedVolumes(effects).const()
  const unavailable: string[] = []
  for (const grant of grants) {
    const result = await sub.tryMountSharedVolume({
      id: grant.id,
      mountpoint: `/mnt/shared/${grant.name}`,
      readonly: grant.readonly,
    })
    if (result.kind === 'unavailable') unavailable.push(grant.name)
  }

  const env = {
    HOME: dataDir,
    NODE_EXTRA_CA_CERTS: '/etc/ssl/certs/ca-certificates.crt',
  }

  // `runHealthScript` execs as the image's default user — here root, because the
  // Dockerfile's last `USER` is root and is never reset. A root-run probe that
  // does `import hermes_cli` (both probes below do, via runtime_provider and
  // gateway.status) creates auth-store files on the data volume — `auth.lock`,
  // `auth.json` — owned by root. That EACCES-breaks the uid-1000 gateway's
  // short-lived Nous/OAuth token refresh, dropping inference until the next boot
  // chown re-owns the files (issue #6). Run the probes as `hermes` (uid 1000),
  // the same user the daemons run as, so whatever they touch on the volume stays
  // uid-1000-owned. Mirrors runHealthScript otherwise (30s exec timeout → SIGKILL
  // → failure).
  const runProbeAsHermes = async (
    script: string,
    message: string,
    errorMessage: string,
  ) => {
    try {
      await sub.execFail(['/opt/hermes/.venv/bin/python3', '-c', script], {
        user: 'hermes',
      })
      return { result: 'success' as const, message }
    } catch (e) {
      console.warn(errorMessage)
      console.warn(String(e))
      return { result: 'failure' as const, message: errorMessage }
    }
  }

  const etagPath = `${dataDir}/.startos/knowledge/bundle.etag`
  const tmpPath = `${bundlePath}.tmp`

  return (
    sdk.Daemons.of(effects)
      .addOneshot('install-root-ca', {
        subcontainer: sub,
        exec: {
          fn: async (subcontainer) => {
            await installRootCA(effects, subcontainer)
            return null
          },
        },
        requires: [],
      })
      .addOneshot('chown', {
        subcontainer: sub,
        // Root-context writers — init's mkdir/merge/cp and the actions' file
        // models — create the volume root, its top-level files and `.startos`
        // owned by root, and the uid-1000 daemons then EACCES on their own
        // auth-store refresh (issue #6). That is the whole set: everything
        // deeper is written by hermes, so a `-R` over the volume walks the
        // agent's repos and caches to repair nothing while both daemons wait
        // on it, and aborts into a retry if a file vanishes mid-traversal.
        exec: {
          // `-h`: root must not follow agent-planted symlinks out of the volume.
          command: [
            'sh',
            '-c',
            `chown 1000:1000 '${dataDir}'; ` +
              `for f in '${dataDir}'/* '${dataDir}'/.[!.]*; do ` +
              `[ ! -L "$f" ] && [ -f "$f" ] && chown -h 1000:1000 "$f"; done; ` +
              `chown -hR -P 1000:1000 '${dataDir}/.startos'`,
          ],
        },
        requires: [],
      })
      .addDaemon('dashboard', {
        subcontainer: sub,
        exec: {
          command: withSubreaper([
            'hermes',
            'dashboard',
            '--host',
            '0.0.0.0',
            '--port',
            dashboardPort.toString(),
            '--no-open',
          ]),
          env,
          user: 'hermes',
        },
        ready: {
          display: i18n('Web Dashboard'),
          gracePeriod: 60_000,
          fn: () =>
            // `/api/status` is upstream's exact-match public probe path; every
            // other endpoint 401s behind the auth gate.
            statusUrl
              ? sdk.healthCheck.checkWebUrl(effects, statusUrl, {
                  successMessage: i18n('The dashboard is ready'),
                  errorMessage: i18n('The dashboard is not ready'),
                })
              : Promise.resolve({
                  result: 'starting' as const,
                  message: i18n('The dashboard is not ready'),
                }),
        },
        requires: ['install-root-ca', 'chown'],
      })
      .addDaemon('gateway', {
        subcontainer: sub,
        exec: {
          command: withSubreaper(['hermes', 'gateway', 'run']),
          env,
          user: 'hermes',
        },
        ready: {
          display: i18n('Messaging Gateway'),
          gracePeriod: 60_000,
          fn: () =>
            runProbeAsHermes(
              GATEWAY_PROBE,
              i18n('The messaging gateway is running'),
              i18n('The messaging gateway is not running'),
            ),
        },
        requires: ['install-root-ca', 'chown'],
      })
      .addHealthCheck('shared-volumes', () =>
        grants.length
          ? {
              ready: {
                display: i18n('Shared Volumes'),
                trigger: sdk.trigger.onceTrigger,
                gracePeriod: 0,
                fn: () =>
                  unavailable.length
                    ? {
                        result: 'failure' as const,
                        message: i18n('Unavailable folders: ${names}', {
                          names: unavailable.join(', '),
                        }),
                      }
                    : {
                        result: 'success' as const,
                        message: i18n(
                          'Shared folders are ready in /mnt/shared',
                        ),
                      },
              },
              requires: [],
            }
          : null,
      )
      // Surfaces onboarding state: green once an LLM provider resolves, otherwise
      // points the user at the Configure Provider action.
      .addHealthCheck('provider-configured', {
        ready: {
          display: i18n('LLM Provider'),
          gracePeriod: 30_000,
          fn: () =>
            runProbeAsHermes(
              PROVIDER_PROBE,
              i18n('An LLM provider is configured'),
              i18n(
                'No LLM provider configured — run the Configure Provider action',
              ),
            ),
        },
        requires: [],
      })
      // Background refresh of the support knowledge bundle (ETag'd HTTP GET).
      .addDaemon('bundle-refresh', {
        subcontainer: sub,
        exec: {
          command: [
            'sh',
            '-c',
            `while true; do ` +
              `curl -fsS --etag-compare "${etagPath}" --etag-save "${etagPath}" -o "${tmpPath}" "${BUNDLE_URL}" ` +
              `&& [ -s "${tmpPath}" ] && mv "${tmpPath}" "${bundlePath}"; ` +
              `sleep 86400; done`,
          ],
          env,
          user: 'hermes',
        },
        ready: {
          display: i18n('Knowledge Bundle'),
          gracePeriod: 30_000,
          fn: () =>
            sdk.healthCheck.runHealthScript(['test', '-f', bundlePath], sub, {
              errorMessage: i18n('The support knowledge bundle is not present'),
              message: () => i18n('The support knowledge bundle is present'),
            }),
        },
        requires: [],
      })
  )
})
