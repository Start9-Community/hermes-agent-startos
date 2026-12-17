# Updating the upstream version

This package runs the **official upstream `nousresearch/hermes-agent` image** — it does not fork or rebuild Hermes. "Upstream" means that published image. The package also bakes in a `start-cli` binary, which tracks a separate StartOS release (see the bottom of this page).

## Determining the upstream version

- **Hermes** ([`NousResearch/hermes-agent`](https://github.com/NousResearch/hermes-agent)) — latest release tag:

  ```bash
  gh release view -R NousResearch/hermes-agent --json tagName -q .tagName
  ```

  Cross-check it has been published to Docker Hub:

  ```bash
  curl -fsSL "https://hub.docker.com/v2/repositories/nousresearch/hermes-agent/tags?page_size=20&ordering=last_updated" | jq -r '.results[].name'
  ```

  Then resolve the **multi-arch manifest-list digest** for the tag (this is what the `Dockerfile`'s `FROM` pins, not a per-arch digest):

  ```bash
  docker buildx imagetools inspect nousresearch/hermes-agent:<tag>
  ```

  The current pin lives in `Dockerfile` (`FROM nousresearch/hermes-agent:v<version>@sha256:<digest>`) and is mirrored as `HERMES_VERSION` in `startos/utils.ts`.

## Applying the bump

- **`Dockerfile`** — set `FROM nousresearch/hermes-agent:v<new version>@sha256:<new list digest>` and update the `# To bump:` comment to the new tag. Confirm the new image still satisfies the hardcoded assumptions in the rest of the `Dockerfile` (`/opt/hermes/.venv` on PATH, `HERMES_HOME=/opt/data`, `HERMES_WRITE_SAFE_ROOT=/opt/data`, which the `Dockerfile` replaces with `/opt/data:/mnt/shared`, root user, `/opt/hermes` workdir).
- **`startos/utils.ts`** — set `HERMES_VERSION` to `<new version>` (without the leading `v`).
- **`startos/versions/current.ts`** — set `version` to `'<release date>:0'`, the upstream release's publish date as `YYYY.M.D` (`v0.21.6`, released 2026-10-08, is `2026.10.8:0`); a second release on the same day takes a fourth component (`2026.10.8.1`). Upstream tags semantic versions since `v0.21.6`, which sort below the dates the package already shipped, so the package version stays the date (`gh release view v<version> -R NousResearch/hermes-agent --json publishedAt -q .publishedAt`).

## The baked `start-cli` (`START_CLI_VERSION`)

Separate from the Hermes image, the `Dockerfile` downloads a `start-cli` binary for the **Login to StartOS** skill, pinned by `START_CLI_VERSION` in `startos/utils.ts`. It tracks the `start-cli` release line in the [`Start9Labs/start-technologies`](https://github.com/Start9Labs/start-technologies) monorepo, not Hermes or StartOS itself.

> [!WARNING]
> **Do not use a bare `gh release view` on that repo.** The monorepo publishes releases for several products under per-product tag prefixes (`start-cli/`, `start-sdk/`, `start-wrt/`, …), so "Latest" may refer to a different product.

Find the latest `start-cli` tag specifically:

```bash
gh release list -R Start9Labs/start-technologies -L 60 --json tagName \
  -q '[.[] | select(.tagName | startswith("start-cli/"))][0].tagName'
```

Set `START_CLI_VERSION` to the version without the `start-cli/v` prefix. The `Dockerfile` constructs the product-scoped tag as `start-cli%2Fv${START_CLI_VERSION}`.

The release must publish both Linux architectures used by this package. Verify the assets before pinning:

```bash
gh release view "start-cli/v<version>" -R Start9Labs/start-technologies \
  --json assets -q '.assets[].name' \
  | grep -E '^start-cli_(x86_64|aarch64)-linux$'
```

The agent treats `skills/start-cli/SKILL.md` as the complete list of commands, so bring it in line with the new binary: drop or replace every command the `start-cli/v*` release notes remove, and confirm each documented command with `start-cli <command> --help`.

Finally, check whether the new CLI needs a newer StartOS than the package itself does — **the two floors are independent.** The package's own floor is the SDK's default, `0.4.3` for start-sdk 5.0.1, which `sharedVolumes: true` also requires; `startos/manifest/index.ts` sets no `osVersion` override. The `start-cli` 3.0.0 release notes call out no server requirement above that floor. Re-derive the relationship on every CLI and SDK bump, and add an override only when the CLI needs more than the SDK's default; a new server-side requirement is called out in the `start-cli/v*` release notes.
