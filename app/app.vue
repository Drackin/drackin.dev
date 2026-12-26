<template>
    <main class="w-full min-h-screen relative flex justify-center items-center">
        <NuxtLoadingIndicator
            :throttle="0"
            :duration="3000"
            color="#fff"
        />
        <div class="w-6/10 max-md:w-full h-full flex flex-col items-center">
            <Navbar />
            <div class="w-full md:border-x md:border-neutral-700 flex-1" id="main">
                <NuxtPage />
            </div>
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
