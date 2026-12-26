<template>
    <figure class="border-y border-neutral-800 bg-neutral-900 px-4 py-8 sm:px-10" aria-label="GitHub contributions">
        <template v-if="data">
            <div class="overflow-x-auto" tabindex="0" aria-label="Daily GitHub activity calendar">
                <div class="min-w-160" :style="{ '--weeks': weeks }">
                    <div class="calendar-grid mb-2 text-xs text-neutral-200" aria-hidden="true">
                        <span
                            v-for="(month, index) in months"
                            :key="month"
                            :style="{ gridColumn: monthColumn(index) }"
                        >{{ month }}</span>
                    </div>
                    <div class="calendar-grid grid-flow-col grid-rows-7">
                        <div
                            v-for="(day, index) in data.contributions"
                            :key="day.date"
                            class="aspect-square rounded-xs"
                            :style="{ backgroundColor: colors[day.level], gridRowStart: index === 0 ? offset + 1 : undefined }"
                            :title="`${day.date} · ${day.count} contributions`"
                        ></div>
                    </div>
                </div>
            </div>
            <figcaption class="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <a :href="profile" class="hover:underline">{{ data.total[year] }} contributions in {{ year }}</a>
                <span class="flex items-center gap-1">
                    Less <i v-for="color in colors" :key="color" class="size-2.5" :style="{ backgroundColor: color }"></i> More
                </span>
            </figcaption>
        </template>
        <a v-else-if="error" :href="profile" class="text-sm text-neutral-400 underline">View contributions on GitHub <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" class="inline" /></a>
        <p v-else role="status" class="text-sm text-neutral-400">Loading GitHub contributions…</p>
    </figure>
</template>

<script setup lang="ts">
const year = new Date().getUTCFullYear()
const profile = 'https://github.com/Drackin'
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const colors = ['#262626', '#404040', '#626262', '#898989', '#bcbcbc']
const start = Date.UTC(year, 0, 1)
const offset = new Date(start).getUTCDay()

function monthColumn(month: number) {
    const days = (Date.UTC(year, month, 1) - start) / 86_400_000
    return Math.floor((days + offset) / 7) + 1
}

const weeks = Math.floor(((Date.UTC(year, 11, 31) - start) / 86_400_000 + offset) / 7) + 1
const { data, error } = await useFetch<{
    total: Record<number, number>
    contributions: { date: string, count: number, level: number }[]
}>(`https://github-contributions-api.jogruber.de/v4/Drackin?y=${year}`, { server: false })
</script>

<style scoped>
.calendar-grid {
    display: grid;
    grid-template-columns: repeat(var(--weeks), minmax(0, 1fr));
    gap: 3px;
}
</style>
