# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Don't track the active backend in `store.json`** — `dependencies.ts` reads `config.yaml`'s `model.provider`, so a dashboard edit moves it too; the store's `provider` is form pre-fill only.
- **The provider id `llamacpp` maps to the package id `llama-cpp`.** The dependency ids are string literals; there is no `-startos` package to import them from.
- **Don't drop the `install-root-ca` oneshot** — without it `start-cli` fails with a TLS error, not an auth one.
