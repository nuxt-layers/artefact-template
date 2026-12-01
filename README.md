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
