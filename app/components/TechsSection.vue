<template>
    <div class="w-full flex justify-center md:items-center">
        <section class="grid w-full max-w-81 grid-cols-2 gap-3 p-3 max-md:overflow-clip md:flex md:max-w-none md:flex-wrap md:justify-center md:items-center">
            <a
                v-for="tech, i in techs"
                :href="tech.url"
                target="_blank"
                rel="noreferrer"
                class="group flex items-center justify-center bg-neutral-900 space-x-3 md:w-36 shadow rounded-md h-16 transition duration-200 hover:-translate-y-1"
                :class="{ 'max-md:hidden': !expanded && i >= visibleCount }"
                :key="i"
            >
                <aside class="text-xl h-full flex items-center justify-center rounded-tl-md rounded-bl-md">
                    <Icon :name="tech.icon" class="grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0" />
                </aside>
                <p class="bg-neutral-900 bg-opacity-10 w- h-full text-sm flex items-center justify-center rounded-tr-md rounded-br-md">
                    {{ tech.tech }}
                </p>
            </a>
            <button
                type="button"
                :aria-expanded="expanded"
                class="relative col-span-2 flex h-11 cursor-pointer items-end justify-center md:hidden"
                @click="toggleTechs"
            >
                <span v-if="!expanded" aria-hidden="true" class="absolute inset-x-0 top-0 grid h-8 grid-cols-2 gap-3 overflow-hidden mask-b-from-40% text-sm text-neutral-400">
                    <span v-for="tech in techs.slice(visibleCount, visibleCount + 2)" :key="tech.tech" class="flex h-16 items-center justify-center gap-3 rounded-md bg-neutral-900">
                        <Icon :name="tech.icon" class="text-xl grayscale" />
                        {{ tech.tech }}
                    </span>
                </span>
                <span class="relative rounded-full border border-neutral-700 bg-neutral-900 px-4 py-1.5 text-sm">
                    {{ expanded ? 'See Less' : 'See More...' }}
                </span>
            </button>
        </section>
    </div>
</template>

<script setup>
const visibleCount = 6
const expanded = ref(false)
let collapsedHeight

async function toggleTechs(event) {
    const grid = event.currentTarget.parentElement
    if (grid.getAnimations().length) return

    const closing = expanded.value
    if (!closing) {
        collapsedHeight = grid.offsetHeight
        expanded.value = true
        await nextTick()
        if (event.detail === 0) grid.children[visibleCount].focus({ preventScroll: true })
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        await grid.animate(
            { height: [`${collapsedHeight}px`, `${grid.offsetHeight}px`] },
            { duration: 350, easing: 'ease-out', direction: closing ? 'reverse' : 'normal' }
        ).finished
    }

    if (closing) {
        expanded.value = false
        await nextTick()
        grid.scrollIntoView({ block: 'nearest' })
    }
}

const techs = [
    {
        tech: "Rust",
        url: "https://rust-lang.org",
        icon: "logos:rust",
    },
    {
        tech: "JavaScript",
        url: "https://developer.mozilla.org/en/docs/Web/JavaScript",
        icon: "logos:javascript",
    },
    {
        tech: "C++",
        url: "https://cplusplus.com/",
        icon: "logos:c-plusplus",
    },
    {
        tech: "Kotlin",
        url: "https://kotlinlang.org",
        icon: "logos:kotlin-icon",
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
        tech: "C",
        url: "https://www.tutorialspoint.com/cprogramming/",
        icon: "logos:c",
    },
    {
        tech: "C#",
        url: "https://docs.microsoft.com/en-us/dotnet/csharp/",
        icon: "logos:c-sharp",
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
