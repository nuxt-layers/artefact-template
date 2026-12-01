/** Demonstration contract; replace with the approved capability's own public surface. */
export interface ArtefactTemplateMarker {
  readonly marker: 'nuxt-layers-artefact-template'
}

export function getArtefactTemplateMarker(): ArtefactTemplateMarker {
  return { marker: 'nuxt-layers-artefact-template' }
}
