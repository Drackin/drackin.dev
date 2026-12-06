<template>
    <div class="h-full">
        <section id="about" aria-labelledby="hero-name">
            <div class="hero-layout">
                <header>
                    <h1 id="hero-name">Sonay<span class="alias"><span aria-hidden="true" class="text-gray-400">// </span>Drackin</span></h1>
                    <p class="hero-detail">Software Developer · Turkey</p>
                </header>

                <button type="button" class="sketch" aria-label="Replay Drackin's portrait drawing" @click="sketchReplay++">
                    <img :src="sketchReplay ? `/sketch.svg?replay=${sketchReplay}` : '/sketch.svg'" alt="" width="600" height="1060" />
                    <span class="sketch-caption">Sonay // Drackin</span>
                </button>
            </div>
        </section>

        <StripedDivider />

        <section class="py-8">
            <h1 class="mb-4 mx-10 max-md:mx-5 text-2xl">about me</h1>

            <div class="w-full flex justify-center px-10">
                <div class="md:w-6/10 w-12/10 text- text-gray-300">
                    <p>
                        Hey! I am Sonay. I am a software developer living in Turkey. I have a passion for creating innovative and efficient solutions. I have experience in various programming languages and frameworks, and I enjoy learning new technologies to stay up-to-date in the ever-evolving field of software development.
                    </p>

                    <p class="mt-4">
                        I co-founded <NuxtLink href="https://paquetlabs.com" target="_blank" rel="noreferrer" class="text-white decoration-dotted">Paquet LLC</NuxtLink>, a software development company that specializes in building web and mobile applications. Through this venture, I have gained valuable experience in project management, team collaboration, and client communication. I am proud of the work we have accomplished and the positive impact we have made for our clients.
                    </p>

                    <p class="mt-4">
                        In addition to my technical skills, I am a strong communicator and team player. I believe that collaboration and effective communication are key to successful project outcomes. I am always eager to contribute my ideas and learn from others in a team environment.
                    </p>

                    <p class="mt-4">
                        Outside of work, I enjoy exploring new places, trying out different cuisines, and spending time with friends and family. I also have a keen interest in music and enjoy playing the guitar in my free time.
                    </p>
                </div>
            </div>
        </section>

        <StripedDivider />
        
        <section id="techs" class="py-8">
            <h1 class="mb-4 mx-10 max-md:mx-5 text-2xl">technologies i use</h1>
            <TechsSection />
        </section>

        <StripedDivider />

        <section id="projects">
            <h1 class="my-4 mx-10 max-md:mx-5 text-2xl">projects and experiences</h1>
            <ProjectsSection />
        </section>

        <StripedDivider />
        
        <section id="repos" class="pb-4">
            <h1 class="my-4 mx-10 max-md:mx-5 text-2xl">my repositories</h1>
            <ReposSection />
        </section>

        <StripedDivider />

        <section id="stats">
            <h1 class="my-4 mx-10 max-md:mx-5 text-2xl">stats</h1>
            <ContributionCalendar />
        </section>

        <StripedDivider />

        <section id="contact">
            <h1 class="my-4 mx-10 max-md:mx-5 text-2xl">contact</h1>
            <ContactSection />
        </section>
    </div>
</template>

<script setup>
const sketchReplay = ref(0)
</script>

<style scoped>
#about {
    container-type: inline-size;
    overflow: hidden;
    background-color: #181818;
    background-image: radial-gradient(#343430 0.65px, transparent 0.85px);
    background-size: 10px 10px;
}

.hero-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 32%;
    align-items: center;
    gap: 6%;
    padding: clamp(2.5rem, 7cqw, 5rem) 8%;
}

#hero-name {
    font-family: 'Geist', sans-serif;
    font-weight: 600;
    font-size: clamp(3rem, 12cqw, 8rem);
    line-height: .94;
    letter-spacing: -.075em;
    color: #f5f2e9;
}

.alias {
    display: block;
    margin-top: .65em;
    font: 400 .32em/1.2 'Geist Mono', monospace;
    letter-spacing: -.05em;
}


.hero-detail {
    white-space: nowrap;
    margin-top: 1.6rem;
    color: #bab9b1;
    font-size: clamp(.8rem, 2cqw, 1rem);
}

.sketch {
    display: grid;
    justify-items: center;
    padding: 8% 8% 0;
    color: #252620;
    background: #e8e5d9;
    box-shadow: 4px 6px 0 #080808;
    transform: rotate(3deg);
    cursor: pointer;
}

.sketch img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    object-position: center 40%;
}

.sketch-caption {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row-reverse;
    width: 100%;
    border-top: 1px solid #adaca1;
    padding: .6em 0;
    font: 500 clamp(.65rem, 1.5cqw, .8rem)/1.2 'Geist Mono', monospace;
}

.sketch:hover .sketch-caption {
    text-decoration: underline;
}

.sketch:focus-visible {
    outline: 3px solid #bacc87;
    outline-offset: 6px;
}

@container (max-width: 28rem) {
    .hero-layout {
        grid-template-columns: minmax(0, 1fr) 34%;
        gap: 4%;
        padding-inline: 6%;
    }

    .hero-detail {
        max-width: 12ch;
        margin-top: 1rem;
    }
}

h1 {
    font-family: 'Geist Mono', monospace;
}
</style>
