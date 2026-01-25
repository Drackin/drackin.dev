<template>
    <div class="h-full flex items-center pb-2">
        <section class="w-full max-h-full flex-wrap flex justify-center sm:items-center">
            
            <div v-if="lanyard" class="shadow transition m-2 hover:-translate-y-1 w-96 h-36 rounded-xl flex p-2 space-x-2 bg-white bg-opacity-10">
                <aside class="flex shrink-0 h-full items-center">
                    <NuxtImg :src="`https://cdn.discordapp.com/app-assets/${lanyard.application_id}/${lanyard.assets!.small_image}.png`" placeholder="/discord.svg" alt="Album Art" class="w-32 h-32 rounded-lg object-cover" />
                </aside>
                <header class="h-full w-full text-sm flex flex-col">
                    <p class="flex items-center">
                        Current Activity
                        <Icon name="simple-icons:discord" class="mx-1" />
                    </p>

                    <p class="text-lg font-semibold line-clamp-2">{{ lanyard.name }}</p>

                    <p class="text-sm whitespace-pre-line">{{ lanyard.details }}</p>

                    <p class="text-gray-300 text-sm whitespace-pre-line line-clamp-1">{{ lanyard.state }}</p>
                </header>
            </div>

            <div v-else class="shadow transition m-2 hover:-translate-y-1 flex flex-col items-center justify-center w-96 h-36 bg-white bg-opacity-10 rounded-xl">
                <span class="font-semibold">Not Doing Anything</span>
                <span class="text-gray-300 text-sm">on Discord</span>
            </div>

            <div class="shadow transition m-2 space-y-2 hover:-translate-y-1 flex flex-col items-center justify-center w-96 h-36 bg-white bg-opacity-10 rounded-xl">
                <p>WakaTime</p>
                <p class="font-semibold text-2xl">{{ (wakatime as any).text }}</p>
                <p>All Time Since Today</p>
            </div>

            <a href="https://github.com/Drackin/Draconv" target="_blank" rel="noreferrer" class="shadow transition m-2 p-2 hover:-translate-y-1 flex items-center w-96 h-36 bg-green-600 bg-opacity-10 rounded-xl space-x-2">
                <aside class="text-xl flex shrink-0">
                    <img src="https://raw.githubusercontent.com/Drackin/Draconv/refs/heads/master/public/icon.png" alt="Project Logo" class="w-32 h-32 rounded-lg bg-neutral-800" />
                </aside>

                <header class="w-full h-full text-sm space-y-1 flex flex-col rounded-tr-md rounded-br-md">
                    <p class="text-lg font-semibold flex items-center">
                        <span>
                            Draconv
                        </span>
                        <Icon name="fa-solid:external-link-alt" class="mx-2 text-sm" />
                    </p>

                    <p class="text-sm whitespace-pre-line">Powerful, open-source, modern, fast and also free file converter.</p>

                </header>
            </a>

            <a href="https://openani.me" target="_blank" rel="noreferrer" class="shadow transition m-2 p-2 hover:-translate-y-1 flex items-center w-96 h-36 bg-white bg-opacity-10 rounded-xl space-x-2">
                <aside class="text-xl flex shrink-0">
                    <img src="https://avatars.githubusercontent.com/u/102548574?s=200&v=4" alt="Project Logo" class="w-32 h-32 rounded-lg bg-neutral-800" />
                </aside>

                <header class="w-full h-full text-sm space-y-1 flex flex-col rounded-tr-md rounded-br-md">
                    <p class="text-lg font-semibold flex items-center">
                        <span>
                            OpenAnime
                        </span>
                        <Icon name="fa-solid:external-link-alt" class="mx-2 text-sm" />
                    </p>

                    <p class="text-sm whitespace-pre-line">OpenAnime is an open source anime platform and a project with my team.</p>

                </header>
            </a>
        </section>
    </div>
</template>

<script setup lang="ts">
import { useLanyard, type Activity } from "~/utils/lanyard"
import gsap from "gsap";
const lanyard = ref<Activity | null>(null)

onMounted(() => useLanyard({
    userId: "589756002493136908",
    onUpdate(presence) {
        lanyard.value = presence.activities.filter(activity => activity.id !== "custom" && activity.id !== "spotify:1")[0] as any
    },
}))

const { data: wakatime } = await useFetch("/get-wakatime")

</script>