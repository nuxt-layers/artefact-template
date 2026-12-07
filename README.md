# Artefact template

A minimal, working Nuxt capability-layer starting point. Use GitHub's **Use this template** to create a repository, or adopt the relevant conventions in an existing repository.

> AI-driven development follows the [governing development protocol](https://github.com/nuxt-layers/architecture/blob/master/CONTRIBUTING.md).

## Development

The canonical shared toolchain comes from [application-test-template/toolchain.json](https://github.com/nuxt-layers-test/application-test-template/blob/445453b4f238c7c8e0fc3c5ca8093d7458e8f0ee/toolchain.json). The local `toolchain.json` records the source revision. The layer declares framework compatibility as a peer; the example host uses the exact selected framework and development tools installed as development dependencies. Nitro and Vite resolve through Nuxt. No Theme Manager or infrastructure is required by the stateless demonstration.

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

The accepted `nuxt-layers-test/application-test-template` master is the canonical shared development baseline. `scripts/sync-toolchain.mjs` is a dependency-free Node CLI; its copy in artefact-template makes the same mechanism available to newly derived layers. Refresh the script from the canonical repository when its implementation changes.

Run from a consumer containing the script:

```powershell
node scripts/sync-toolchain.mjs --check
node scripts/sync-toolchain.mjs --apply
```

Or run the canonical script against an existing local repository without copying it:

```powershell
node D:/my_projects/web_apps/nuxt_layers_test/application_test_template/scripts/sync-toolchain.mjs --root D:/my_projects/web_apps/nuxt_layers/configuration --check
```

The default check is read-only and returns a non-zero exit code on drift or failed retrieval. It resolves accepted master with Git, retrieves only the baseline JSON at that exact commit, and validates stable versions. A later commit with unchanged applicable versions does not itself cause drift. The opt-in `--apply` changes only applicable declarations in package.json, .node-version and the local toolchain record (toolchain.json, or an existing toolchain-baseline.json). It neither installs packages nor changes lockfiles, peers, layer/library runtime engine ranges, capability-specific dependencies, CI, Git branches or infrastructure.

Profiles are inferred from Nuxt framework ownership (nuxt-host, nuxt-layer-development, typescript); an optional --profile must agree with the manifest. Hosts own shared framework runtime dependencies; layers install the framework as development dependencies; framework-independent packages acquire no Nuxt dependencies. Optional tools are synchronised only where already declared, including the @playwright/test alias. Framework-managed Nitro and Vite remain Nuxt-resolved, not overridden.

After applying, review git diff, activate the declared Node/Corepack/pnpm, generate the actual lockfile with pnpm install --no-frozen-lockfile, run the repository's normal checks and a frozen install. Run `--check --installed` for current canonical declaration and installed-version verification, or the existing offline `pnpm toolchain:verify` where present. Check Corepack and pnpm CLI versions separately. Never merge a declaration change without resolving and verifying its lockfile. No auto-upgrade, push or merge is performed.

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

`pnpm check:architecture` runs the structural layout check and the declared minimal-host composition measurement. `pnpm check:composition` continues to check the original example.

`pnpm test:architecture` tests the verifier itself. The dependency-free checker is copied identically between the two templates; maintain the implementation in `artefact-template` and synchronise the tested copy in this repository when changed. `node scripts/check-architecture.mjs inventory <literal-marker>` lists candidate source references for review; names and counts are not a proof of encapsulation. Review all capability-specific integration including wrappers and runtime setup, document justified exclusions and mark a selection complete only after review. A `src/` tree in a Nuxt-contributing repository requires architectural justification; the structural check reports review required, not an automatic exception. A standalone library may retain `src/`.

`node scripts/check-architecture.mjs upgrade <baseline-commit> <candidate-commit>` checks committed consumer source independence (dependency value changes and a changed lockfile only; a lockfile-only refresh is allowed). Run against an isolated dependency-only consumer commit; keep test additions separately reviewable. Verify actual resolved provider identity, frozen installation, migrations, public compatibility, build, security and functional acceptance separately. None of these structural checks proves operational completeness: exercise actual source-owned operations and protected queries, with real providers where required, under the governing development protocol. Report missing evidence explicitly. Do not treat a successful reporting run as a passing architecture gate.

The composition commands display a concise table of selected source-line scores and the 50-line target, followed by counts above, at and below the ceiling and incomplete selections. The table never changes strict or reporting exit semantics. For detailed machine-readable per-file evidence run `node scripts/check-architecture.mjs composition scripts/architecture-composition.json` (add `--report` for reporting-only execution). The direct CLI retains JSON output unless `--table` is supplied.

Existing artefact and independent acceptance repositories can use the accepted `artefact-template/scripts/check-architecture.mjs` directly by absolute path from their own repository working directory, without installing a package or copying a Nuxt example. Its `layout`, `inventory` and `upgrade` modes operate on the current Git repository; `composition` requires a repository-tracked selection manifest reviewed for that consumer. The verifier's regression suite can also be run from the accepted template checkout. For persistent local and CI use, adopt the identical tested verifier and regression suite in the owning repository, prepare the applicable composition evidence (including in independent consumer repositories), and integrate applicable checks into the existing quality gate. Do not copy the demonstration manifest or mark incomplete attribution as complete. Libraries without a composition operation do not acquire an artificial one. Template updates alone do not update existing repositories.
