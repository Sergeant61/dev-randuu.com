import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { meteor } from 'meteor-vite/plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    svelte({
      configFile: 'svelte.config.mjs',
    }),
    tailwindcss(),
    meteor({
      clientEntry: 'client/entry-vite.ts',
      serverEntry: 'server/entry-vite.ts',
      enableExperimentalFeatures: true,
      stubValidation: {
        ignorePackages: ['meteor/alanning:roles', 'meteor/mongo'],
        warnOnly: false,
        disabled: true,
      },
    }),
  ],
  build: {
    sourcemap: process.env.NODE_ENV !== 'production',
  },
  server: {
    allowedHosts: ['dev.randuu.com', 'randuu.com'],
  },
  resolve: {
    alias: {
      tinro5: '/node_modules/tinro5/dist/tinro.es.js',
    },
  },
})
