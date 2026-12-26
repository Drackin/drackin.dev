<template>
    <div class="px-5 sm:px-10">
        <p v-if="status === 'pending'" role="status" class="py-4 text-sm text-neutral-400">
            Loading repositories…
        </p>
        <p v-else-if="error" class="py-4 text-sm text-neutral-400">
            Couldn’t load repositories.
            <a href="https://github.com/Drackin?tab=repositories" class="text-[#cee19f] underline">View on GitHub <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" class="inline" /></a>
        </p>
        <ul v-else-if="repos?.length" class="repo-grid">
            <li v-for="repo in repos" :key="repo.id" class="min-w-0">
                <a
                    :href="repo.html_url"
                    target="_blank"
                    rel="noreferrer"
                    class="group flex h-full min-h-40 flex-col gap-3 bg-neutral-900 p-5 hover:bg-neutral-900/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#bacc87]"
                >
                    <div class="flex items-baseline justify-between gap-4">
                        <h2 class="font-mono text-lg leading-tight font-medium tracking-tight text-[#f5f2e9] wrap-anywhere">
                            {{ repo.name }}
                        </h2>
                        <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" class="shrink-0 text-neutral-500 group-hover:text-white group-focus-visible:text-white" />
                    </div>
                    <p v-if="repo.description" class="line-clamp-3 text-sm leading-relaxed text-neutral-400 wrap-anywhere">
                        {{ repo.description }}
                    </p>
                    <div class="mt-auto flex items-center gap-3 border-t border-white/10 pt-3 font-mono text-xs">
                        <span v-if="repo.language" class="inline-flex items-center gap-2 text-white">
                            <span aria-hidden="true" class="size-1.5 rounded-full bg-white"></span>
                            {{ repo.language }}
                        </span>
                        <span class="ml-auto inline-flex items-center gap-1.5 text-neutral-400">
                            <span aria-hidden="true">☆</span>
                            {{ repo.stargazers_count }}<span class="sr-only"> stars</span>
                        </span>
                    </div>
                </a>
            </li>
        </ul>
        <p v-else class="py-4 text-sm text-neutral-400">No public repositories yet.</p>
    </div>
</template>

<script setup lang="ts">
interface Repository {
    id: number
    name: string
    html_url: string
    description: string | null
    language: string | null
    stargazers_count: number
}

const { data: repos, status, error } = await useFetch<Repository[]>(
    'https://api.github.com/users/Drackin/repos'
)
</script>

<style scoped>
.repo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
    gap: 1px;
    overflow: hidden;
    border: 1px solid #393b35;
    border-radius: .5rem;
    background: #0b0b0b;
}
</style>
