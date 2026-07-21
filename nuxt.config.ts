import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devServer: {
    host: '0.0.0.0',
    port: 3000
  },
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  routeRules: {
    "/**": { prerender: true },
  },
  app: {
    head: {
      htmlAttrs: { lang: "hr" },
      title: "Rast | Hortikultura i uređenje zelenih površina",
      meta: [
        {
          name: "description",
          content:
            "Projektiranje, uređenje i održavanje vrtova, okućnica, travnjaka i maslinika diljem Hrvatske i susjednih zemalja.",
        },
        { name: "theme-color", content: "#173d34" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "anonymous",
        },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&display=swap",
        },
        { rel: "preload", as: "image", href: "/img/optimized/hero-1600.webp", type: "image/webp" },
      ],
    },
  },

  
  // Other Nuxt options...
});
