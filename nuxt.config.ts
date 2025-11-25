// https://nuxt.com/docs/api/configuration/nuxt-config
import {createResolver} from 'nuxt/kit'

const resolver = createResolver(import.meta.url)
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    ssr: true,
    modules: [
        '@pinia/nuxt',
        '@nuxtjs/tailwindcss'
    ],
    css: [
        resolver.resolve('./assets/main.css'),
    ],
})
