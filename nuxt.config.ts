import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    devtools: { enabled: true },
    compatibilityDate: "2026-01-25",
    routeRules: {
        "/techs": { redirect: "/#techs" },
        "/repos": { redirect: "/#repos" },
        "/stats": { redirect: "/#contact" },
    },
    vite: {
        // pnpm installs a second vite@7.3.0 for @tailwindcss/vite because its
        // subtree resolves vite's optional lightningcss peer, so that copy's
        // `Plugin` type is distinct from the one Nuxt's `vite.plugins` expects.
        // Same runtime version — only the declarations are unrelated.
        plugins: [tailwindcss() as any],
    },
    modules: ["@nuxt/image", "@pinia/nuxt", "@nuxt/icon"],
    css: ["~/assets/main.css"],
    image: {
        ipx: {
            maxAge: 60 * 60 * 1000
        }
    },
    app: {
        head: {
            title: "Drackin",
            link: [
                {
                    rel: "icon",
                    href: "https://avatars.githubusercontent.com/u/78258229",
                },
            ],
            meta: [
                { name: "theme-color", content: "#3b82f6" },
                { name: "author", content: "Drackin" },
                { name: "description", content: "Hello! I'm Drackin. I'm a developer, violinist, guitarist and athlete. This is my portfolio." },
                { property: "og:title", content: "Drackin" },
                { property: "og:site_name", content: "drackin.com" },
                { property: "og:image", content: "/banner.png" },
                { property: "og:type", content: "website" },
                { name: "twitter:card", content: "/banner.png" },
                { name: "twitter:title", content: "Drackin" },
                { name: "twitter:description", content: "Hello! I'm Drackin. I'm a developer, violinist, guitarist and athlete. This is my portfolio." },
                { property: "og:description", content: "Hello! I'm Drackin. I'm a developer, violinist, guitarist and athlete. This is my portfolio." },
                { name: "keywords", content: "Drackin, drackin, drackin best, Drackin Best, github drackin, ess, portfolio, developer, blog drackin, drackin blog, blog, ess web, drackin website, drackin site, drackin me, drackin.com" }
            ],
            htmlAttrs: {
                lang: "en"
            },
        },
        pageTransition: { name: "page", mode: "out-in" },
    },
    runtimeConfig: {
        wt_api_key: process.env.WT_API_KEY,
        sp_client_id: process.env.SP_CLIENT_ID,
        sp_client_secret: process.env.SP_CLIENT_SECRET,
        sp_refresh_token: process.env.SP_REFRESH_TOKEN,
    }
});
