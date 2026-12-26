<template>
    <ul class="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-3 px-5 pb-6 sm:px-10">
        <li v-for="link in contactLinks" :key="link.name">
            <a
                :href="link.url"
                :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                rel="noreferrer"
                class="group flex h-full items-center gap-3 rounded-lg border border-neutral-700 bg-neutral-900 p-4 hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-white"
            >
                <Icon :name="link.icon" aria-hidden="true" class="shrink-0 text-lg text-neutral-400" />
                <span class="min-w-0">
                    <span class="block font-mono group-hover:underline">{{ link.name }}</span>
                    <span class="block text-sm text-neutral-400 wrap-anywhere">{{ link.username }}</span>
                </span>
                <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" class="ml-auto shrink-0 text-neutral-400" />
            </a>
        </li>
    </ul>
</template>
