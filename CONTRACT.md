# Artefact template contract

This is a development scaffold, not an operational capability. The sample is stateless, has no authority over domain data and must be replaced by the real artefact's approved contract.

## Install

For a Nuxt host during development, install `pnpm add github:nuxt-layers/artefact-template#master` and add `'@nuxt-layers/artefact-template'` to the host's Nuxt `extends` array. The template's own example instead extends the local source (`../..`). Host Nuxt compatibility is ^4.7.0; the example uses the canonical toolchain. Development source is consumed through the host's Nuxt/TypeScript build; there is no published JavaScript library build.

## Settings

None. The layer does not alter host framework settings or register its own routes. The example binds to loopback only.

## Host passes

Nothing for the stateless demonstration. Real capabilities document their required host ports and one composition operation here.

## Client and server functions

- `@nuxt-layers/artefact-template/contracts` exports `ArtefactTemplateMarker` and `getArtefactTemplateMarker(): ArtefactTemplateMarker`. The return value is `{ marker: 'nuxt-layers-artefact-template' }`; it accepts no inputs and has no domain failure codes.
- `readArtefactTemplateMarker()` is an inherited Nuxt server utility returning the same marker. For example, a host may return it from its own `defineEventHandler(() => readArtefactTemplateMarker())`.

The example host supplies `GET /api/template-smoke` to demonstrate the utility. This route is not registered by the layer.

## Permissions

None. The marker contains no protected data and grants no permissions.

## Screens

Not applicable. The layer has no presentation part. The minimal host's page is host-owned.

## Headless surface

No special screen duties. There is no authentication, persistence, external provider or business functionality in this demonstration.

## You will hit this

The marker is only evidence that the layer was composed; it is not a readiness probe for a real service. Replace the sample when deriving a real artefact. Required operational dependencies and real permissions must be declared and enforced by that artefact.
