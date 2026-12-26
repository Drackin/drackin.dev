<template>
    <nav
        aria-label="Primary"
        class="@container relative z-50 w-full shrink-0 md:border-x border-b border-neutral-700 bg-[#141414] font-mono text-[#f5f2e9] max-md:sticky max-md:top-0 max-md:motion-safe:transition-transform max-md:motion-safe:duration-200 max-md:has-focus-visible:translate-y-0"
        :class="{ 'max-md:-translate-y-full': navHidden && !menuOpen }"
        @keydown.esc="closeMenu"
        @focusout="leaveNav"
    >
        <div class="flex h-16 items-center justify-between gap-4 px-[5%]">
            <button @click="() => { menuOpen = false; scrollTo('about') }" class="flex min-h-11 items-center text-lg font-semibold tracking-tight">
                drackin<span class="text-neutral-400">.dev</span>
            </button>

            <button
                ref="toggle"
                type="button"
                aria-controls="nav-links"
                :aria-expanded="menuOpen"
                class="flex min-h-11 cursor-pointer items-center gap-2 text-sm @min-[38rem]:hidden"
                @click="menuOpen = !menuOpen"
            >
                {{ menuOpen ? 'Close' : 'Menu' }}
                <span aria-hidden="true" class="text-lg text-neutral-400">{{ menuOpen ? '−' : '+' }}</span>
            </button>

            <div id="nav-links" class="nav-links" :class="{ open: menuOpen }">
                <button
                    v-for="section in sections"
                    :key="section"
                    :href="'#' + section"
                    :aria-current="($route.hash || '#about') === '#' + section ? 'location' : undefined"
                    class="section-link flex min-h-11 items-center rounded px-3 text-sm text-neutral-400 hover:text-white"
                    @click="() => { menuOpen = false; scrollTo(section); }"
                >
                    {{ section }}
                </button>
                <a
                    href="/go/spotify"
                    target="_blank"
                    rel="noreferrer"
                    class="flex min-h-11 items-center gap-2 px-3 text-sm text-[#cee19f] hover:text-white @min-[38rem]:ml-auto"
                    @click="menuOpen = false"
                >
                    <Icon name="simple-icons:spotify" /> spotify <Icon name="lucide:arrow-up-right" mode="svg" aria-hidden="true" />
                </a>
                <div class="mt-2 flex justify-between border-t border-neutral-700 pt-2 @min-[38rem]:hidden">
                    <a
                        v-for="social in contactLinks"
                        :key="social.name"
                        :href="social.url"
                        :aria-label="social.name"
                        target="_blank"
                        rel="noreferrer"
                        class="grid size-11 place-items-center text-neutral-400 hover:text-[#cee19f]"
                        @click="menuOpen = false"
                    >
                        <Icon :name="social.icon" />
                    </a>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">
const menuOpen = ref(false)
const navHidden = ref(false)
const toggle = ref<HTMLButtonElement | null>(null)
const sections = ['about', 'techs', 'projects', 'repos', 'stats', 'contact']
let lastScrollY = 0

function updateNavbar() {
    const y = Math.max(0, window.scrollY)
    if (y === lastScrollY) return
    navHidden.value = !menuOpen.value && y >= 64 && y > lastScrollY
    lastScrollY = y
}

onMounted(() => {
    lastScrollY = window.scrollY
    window.addEventListener('scroll', updateNavbar, { passive: true })
})

onUnmounted(() => window.removeEventListener('scroll', updateNavbar))

function closeMenu() {
    if (menuOpen.value) {
        menuOpen.value = false
        toggle.value?.focus()
    }
}

function leaveNav(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) {
        menuOpen.value = false
    }
}

const scrollTo = (id: string) => {
    const target = document.getElementById(id);

    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
</script>

<style scoped>
.nav-links {
    display: grid;
    position: absolute;
    inset: 100% 0 auto;
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;
    padding: .75rem 4%;
    border-bottom: 1px solid #484940;
    background: #0b0b0b;
}

@container (width < 38rem) {
    .nav-links {
        visibility: hidden;
        pointer-events: none;
        opacity: 0;
        transform: translateY(-8px);
    }

    .nav-links.open {
        visibility: visible;
        pointer-events: auto;
        opacity: 1;
        transform: none;
    }

    @media (prefers-reduced-motion: no-preference) {
        .nav-links {
            transition: opacity 150ms ease-out, transform 150ms ease-out, visibility 0s 150ms;
        }

        .nav-links.open {
            transition-delay: 0s;
        }
    }
}

.section-link[aria-current] {
    background: #252525;
    color: #fff;
}

nav :is(a, button):focus-visible {
    outline: 2px solid #bacc87;
    outline-offset: 2px;
}

@container (min-width: 38rem) {
    .nav-links {
        position: static;
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        margin-left: 4%;
        max-height: none;
        overflow: visible;
        padding: 0;
        border: 0;
        background: transparent;
    }

    .section-link {
        min-height: 2rem;
    }
}
</style>
