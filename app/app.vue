<template>
    <main class="w-full h-screen overflow-hidden relative flex justify-center items-center">
        <NuxtLoadingIndicator
            :throttle="0"
            :duration="3000"
            color="#155DFC"
        />
        <div class="w-full h-full top-0 left-0 absolute z-[-1]">
            <NuxtImg src="/bg.svg" class="max-md:hidden w-full h-full blur-[200px]" draggable="false" alt="" />
            <NuxtImg src="/bg-mobile.svg" class="md:hidden w-full h-full blur-[125px]" draggable="false" alt="" />
        </div>
        <div class="w-full h-full flex flex-col">
            <Navbar />
            <div class="w-full overflow-y-auto px-2 flex-1" id="main">
                <NuxtPage />
            </div>
            <Footer />
        </div>
    </main>
</template>

<style>

.page-enter-active,
.page-leave-active {
  transition: all 0.2s;
}

.page-enter-to,
.page-leave-from {
    opacity: 1;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
