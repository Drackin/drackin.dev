<template>
    <ul class="divide-y divide-neutral-700 border-y border-neutral-700">
        <li v-for="project in projects" :key="project.url">
            <NuxtLink
                :href="project.url"
                target="_blank"
                rel="noreferrer"
                class="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-3 py-5 hover:bg-neutral-900/50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:px-4 md:flex md:gap-4"
            >
                <NuxtImg :src="project.image" alt="" width="36" height="36" class="size-9 shrink-0 object-contain rounded-lg border border-neutral-700 md:size-12" />
                <div class="contents min-w-0 md:block">
                    <h2 class="font-mono text-lg wrap-break-word text-neutral-100 group-hover:underline">{{ project.name }}</h2>
                    <p v-if="project.description" class="col-span-full mt-1 text-sm leading-relaxed text-neutral-300">{{ project.description }}</p>
                    <ol v-if="project.achievements?.length" class="col-span-full my-3 list-decimal space-y-1 pl-6 text-sm ml-3 leading-relaxed text-neutral-300 marker:font-mono marker:text-neutral-400">
                        <li v-for="achievement in project.achievements" :key="achievement">{{ achievement }}</li>
                    </ol>
                    <p class="col-span-full mt-1 font-mono text-xs break-all text-neutral-400">{{ hostname(project.url) }}</p>
                </div>
                <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" class="col-start-3 row-start-1 ml-auto shrink-0 text-neutral-400" />
            </NuxtLink>
        </li>
    </ul>
</template>

<script setup>
const hostname = (url) => new URL(url).hostname

const projects = ref([
    {
        name: "Paquet LLC",
        url: "https://paquetlabs.com",
        image: "https://avatars.githubusercontent.com/u/300100907",
        description: "Paquet LLC is a software development company that specializes in building web and mobile applications.",
        achievements: [
            "Building a software development company from scratch.",
            "Creating a portfolio of web and mobile applications.",
            "Implementing best practices for software development.",
            "Learning how to manage a team of developers and designers.",
        ],
    },
    {
        name: "Minion",
        url: "https://github.com/minion-js",
        image: "https://avatars.githubusercontent.com/u/355064894",
        description: "Minion is a framework for building fast cross-platform mobile apps in React, Svelte and Vue.",
        achievements: [
            "Creating a framework that allows developers to build cross-platform mobile apps with ease.",
            "Designing a flexible architecture for cross-platform compatibility.",
            "Implementing efficient state management solutions.",
            "Optimizing performance for smooth user experiences.",
        ],
    },
    {
        name: "Draconv",
        url: "https://draconv.drackin.dev",
        image: "https://draconv.drackin.dev/icon.png",
        achievements: [
            "Making a cross-platform file conversion application with Tauri.",
            "Implementing a modern and user-friendly interface for the application.",
            "Figuring out how to handle various file formats and conversion options.",
            "Learning how IPC works and how to use it to communicate between the frontend and backend.",
        ],
        description: "Draconv is a cross-platform, free, modern and also open-source file conversion application built with Tauri.",
    },
    {
        name: "OpenAnime",
        url: "https://openani.me",
        image: "https://avatars.githubusercontent.com/u/102548574",
        description: "OpenAnime is a free anime streaming platform that allows users to watch anime online with 4k quality and no ads.",
        achievements: [
            "Creating a responsive and user-friendly interface for the platform.",
            "Implementing a robust search and filtering system for anime titles.",
            "Building various anime streaming APIs from scratch.",
            "Training a machine learning model to make the animes smoother and higher quality.",
        ],
    },
])
</script>
