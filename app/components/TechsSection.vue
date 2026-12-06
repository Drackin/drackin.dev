<template>
    <div class="w-full flex justify-center md:items-center">
        <section class="flex-wrap flex justify-center md:items-center p-3 gap-3">
            <a
                v-for="tech, i in techs"
                :href="tech.url"
                target="_blank"
                rel="noreferrer"
                class="group flex items-center justify-center bg-neutral-900 space-x-3 w-36 shadow rounded-md h-16 transition duration-200 hover:-translate-y-1"
                :key="i"
            >
                <aside class="text-xl h-full flex items-center justify-center rounded-tl-md rounded-bl-md">
                    <Icon :name="tech.icon" class="grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0" />
                </aside>
                <p class="bg-neutral-900 bg-opacity-10 w- h-full text-sm flex items-center justify-center rounded-tr-md rounded-br-md">
                    {{ tech.tech }}
                </p>
            </a>
        </section>
    </div>
</template>

<script setup>
const techs = [
    {
        tech: "JavaScript",
        url: "https://developer.mozilla.org/en/docs/Web/JavaScript",
        icon: "logos:javascript",
    },
    {
        tech: "Python",
        url: "https://python.org/",
        icon: "logos:python",
    },
    {
        tech: "Java",
        url: "https://java.com/",
        icon: "logos:java",
    },
    {
        tech: "Kotlin",
        url: "https://kotlinlang.org",
        icon: "logos:kotlin-icon",
    },
    {
        tech: "C",
        url: "https://www.tutorialspoint.com/cprogramming/",
        icon: "logos:c",
    },
    {
        tech: "C++",
        url: "https://cplusplus.com/",
        icon: "logos:c-plusplus",
    },
    {
        tech: "C#",
        url: "https://docs.microsoft.com/en-us/dotnet/csharp/",
        icon: "logos:c-sharp",
    },
    {
        tech: "Rust",
        url: "https://rust-lang.org",
        icon: "logos:rust",
    },
    {
        tech: "TypeScript",
        url: "https://typescriptlang.org/",
        icon: "logos:typescript-icon",
    },
    {
        tech: "HTML",
        url: "https://w3schools.com/html/",
        icon: "logos:html-5",
    },
    {
        tech: "React",
        url: "https://reactjs.org/",
        icon: "logos:react",
    },
    {
        tech: "Vue",
        url: "https://vuejs.org/",
        icon: "logos:vue",
    },
    {
        tech: "Svelte",
        url: "https://svelte.dev/",
        icon: "logos:svelte-icon",
    },
    {
        tech: "Git",
        url: "https://git-scm.com/",
        icon: "logos:git-icon",
    },
    {
        tech: "Tailwind",
        url: "https://tailwindcss.com/",
        icon: "logos:tailwindcss-icon",
    },
    {
        tech: "VS Code",
        url: "https://code.visualstudio.com/",
        icon: "logos:visual-studio-code",
    },
    {
        tech: "Next.js",
        url: "https://nextjs.org/",
        icon: "logos:nextjs-icon",
    },
    {
        tech: "Nuxt.js",
        url: "https://nuxtjs.org/",
        icon: "logos:nuxt-icon",
    },
    {
        tech: "Node.js",
        url: "https://nodejs.org/",
        icon: "logos:nodejs-icon",
    },
];
</script>
