# Artefact template

A minimal, working Nuxt capability-layer starting point. Use GitHub's **Use this template** to create a repository, or adopt the relevant conventions in an existing repository.

> AI-driven development follows the [governing development protocol](https://github.com/nuxt-layers/architecture/blob/master/CONTRIBUTING.md).

## Development

The canonical shared toolchain is [Development Tools' catalogue](https://github.com/nuxt-layers-test/development-tools/blob/master/toolchain-catalogue.json). The local `toolchain.json` records the source revision. The layer declares framework compatibility as a peer; the example host uses the exact selected framework and development tools installed as development dependencies. Nitro and Vite resolve through Nuxt. No Theme Manager or infrastructure is required by the stateless demonstration.

```powershell
fnm use 26.14.0
corepack install
pnpm install --frozen-lockfile
pnpm check
pnpm dev
```

Open http://127.0.0.1:3110/ to see the minimal host, or http://127.0.0.1:3110/api/template-smoke to see the inherited server contract. `pnpm check` verifies the toolchain, types, public helper, example composition budget, production build and one production-server smoke test. The example is also the playground; no second host is necessary.

When the baseline or dependency declarations change, generate the real lockfile with `pnpm install --no-frozen-lockfile`, run `pnpm check`, verify a frozen install and commit the resulting lockfile. Do not construct a lockfile manually. Corepack should be 0.36.0.

## Toolchain synchronisation

[ADR-0013](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0013-development-toolchain-baseline.md) assigns accepted Development Tools master as the version authority. The shared [Development Tools contract](https://github.com/nuxt-layers-test/development-tools/blob/master/CONTRACT.md) owns the CLI implementation.

From a consuming repository with the development dependency installed:

```powershell
pnpm toolchain:drift
pnpm toolchain:sync
pnpm install --no-frozen-lockfile
pnpm toolchain:verify
```

The application-test-template is the reference integration consumer. All consumers verify their applicable snapshot and actual installed graph against the packaged catalogue, and use drift/sync for accepted-master freshness; to check another checkout without installing there, run `pnpm exec development-tools toolchain sync --check --root <consumer-path>` from this installed template. The legacy `scripts/sync-toolchain.mjs` path forwards to the installed CLI for existing external scripts. No duplicated verification implementation remains.

Synchronisation checks accepted master at a resolved immutable commit; explicit apply updates applicable declarations and provenance, not lockfiles, runtime engine ranges for libraries, peer compatibility or unrelated dependencies. Review the diff, regenerate the real lockfile, select Node/Corepack/pnpm and verify frozen installation and applicable checks. Offline verification checks the local snapshot and packaged catalogue, not online canonical freshness. Framework-managed resolutions are validated, not arbitrarily overridden. No auto-upgrade, commit, push or merge.

## Repository layout

- `nuxt.config.ts` — layer entry point.
- `shared/contracts.ts` — intentional public contracts and framework-independent helpers.
- `server/` — headless server implementation and public Nuxt utility.
- `examples/minimal-host/` — local consumer and playground, excluded from distributed files.
- `tests/` — focused contract and built-host smoke checks.
- `CONTRACT.md` — public consumer handover.
- `docs/capability.example.json` — illustrative manifest, not a registered capability.

## Start a real artefact

Rename the package, repository URL, public helper and example route. Replace the demonstration contract with the approved artefact's contract, and replace the sample tests with its real behaviour. For a Nuxt capability, create the real root `capability.json` using the example and its approved classification, provides and requires entries. Declare direct Nuxt extension edges separately if applicable.

Add only the runtime libraries, provider ports, infrastructure manifest, owned schema/migrations, permissions, presentation and documentation that the approved design requires. Never copy placeholder permissions, false readiness, fake persistence or operational claims. If the capability is stateful, consume real scoped infrastructure in integration; the template does not waive that acceptance. Optional presentation uses Theme Manager's semantic vocabulary and remains separable from the core.

Framework-independent artefacts use the applicable Node/TypeScript/pnpm conventions, explicit exports, and a minimal independent consumer instead of Nuxt, Vue and the Nuxt example. Do not add an artificial framework, server or data store. The composition budget and verification must be adapted to the actual public contract.

See [CONTRACT.md](CONTRACT.md) for the template demonstration. This repository is scaffolding, not a production capability.

## Architecture conformance

This repository consumes the shared development-only package `@nuxt-layers-test/development-tools`. The package owns verifier algorithms and regression tests. This repository retains its own reviewed composition manifest, contract checks and functional acceptance. Do not copy the common implementation or substitute generic verifier tests for actual consumer checks.

```powershell
pnpm check:architecture
pnpm report:architecture
```

Strict verification is part of the existing quality sequence; the minimal-host smoke test and contract test remain independently owned by this template.

Both commands show the score/target table and counts. For detailed per-file JSON and additional checks:

```powershell
pnpm exec development-tools architecture composition scripts/architecture-composition.json --report
pnpm exec development-tools architecture inventory <literal-marker>
pnpm exec development-tools architecture upgrade <baseline-commit> <candidate-commit>
```

A composition selection is complete only after actual attribution review. Upgrade comparison checks committed consumer source independence, not actual dependency compatibility, migration, runtime acceptance or operational completeness. Keep the applicable real-provider, headless, browser and security tests in their owning repositories. Existing artefacts do not acquire the dependency automatically; adopt it during their corrective work. Standalone libraries without a composition operation can use the layout command without an artificial manifest.

## Shared acceptance helpers

`pnpm check:package` validates explicit public package entries. CI also checks the actual npm pack inventory. The built-host smoke test uses the shared bounded HTTP helper; its contract and expected marker remain local. Dependency graph checks require a reviewed complete graph, not invented extension edges. See the Development Tools contract for browser, HTTP and graph helpers where applicable.
