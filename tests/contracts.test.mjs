import assert from 'node:assert/strict'
import test from 'node:test'
import { getArtefactTemplateMarker } from '@nuxt-layers/artefact-template/contracts'

test('the public contract returns the documented marker without a provider', () => {
  assert.deepEqual(getArtefactTemplateMarker(), { marker: 'nuxt-layers-artefact-template' })
})
