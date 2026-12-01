export default defineNuxtConfig({
  extends: ['../..'],
  compatibilityDate: '2026-06-30',
  // Host-only compatibility bridge for Nuxt's legacy Vite CSS option.
  vite: {
    plugins: [{
      name: 'test-host-css-sourcemap-compatibility',
      enforce: 'pre',
      config(config) {
        const legacy = config.css?.devSourcemap
        if (legacy === undefined || !config.css) return
        delete config.css.devSourcemap
        const dev = config.dev ??= {}
        const previous = dev.sourcemap
        dev.sourcemap = typeof previous === 'boolean'
          ? { js: previous, css: previous }
          : { ...previous, css: previous?.css ?? legacy }
      },
    }],
  },
  nitro: { esbuild: { options: { target: 'es2022' } } },
})
