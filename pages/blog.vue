<template>
  <div class="notes-page">
    <header class="notes-hero">
      <div class="shell" data-reveal>
        <p class="section-kicker">Bilješke s terena</p>
        <h1 class="display-title">Priče o prostoru, radu i rastu.</h1>
        <p class="lead">Pogled iza kulisa naših sezonskih radova i projekata uređenja zelenih površina.</p>
      </div>
    </header>

    <section class="section notes" aria-label="Priče s terena">
      <div class="shell notes-grid">
        <article v-for="(note, index) in notes" :key="note.title" class="note-card" data-reveal :data-reveal-delay="index * 90">
          <img :src="note.image" :alt="note.alt" width="900" height="675" />
          <div>
            <p class="eyebrow">{{ note.category }}</p>
            <h2>{{ note.title }}</h2>
            <p>{{ note.text }}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="notes-cta">
      <div class="shell" data-reveal>
        <p class="eyebrow">Imate sličan projekt?</p>
        <h2>Vaš prostor može biti naša sljedeća priča.</h2>
        <NuxtLink class="button button-primary" to="/#kontakt">Započnimo razgovor <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Bilješke s terena | Rast' })

const notes = [
  {
    category: 'Sezonski radovi',
    title: 'Berba maslina',
    text: 'Dobar rezultat počinje pravim trenutkom, dobro organiziranim timom i pažljivim odnosom prema svakom stablu.',
    image: '/img/optimized/gallery-1.webp',
    alt: 'Berba maslina u mediteranskom masliniku',
  },
  {
    category: 'Uređenje okućnice',
    title: 'Projekt Bukovac',
    text: 'Od zahtjevnog terena do čiste, funkcionalne zelene cjeline koja povezuje kuću s njezinim okolišem.',
    image: '/img/optimized/dubrava-wide-1600.webp',
    alt: 'Uređena prostrana zelena okućnica',
  },
]
</script>

<style scoped>
.notes-page {
  background: var(--cream-50);
}

.notes-hero {
  padding: clamp(9rem, 16vw, 13rem) 0 clamp(4rem, 8vw, 7rem);
  background: var(--forest-900);
  color: var(--white);
}

.notes-hero .section-kicker {
  color: var(--leaf-400);
}

.notes-hero .display-title {
  max-width: 10ch;
}

.notes-hero .lead {
  color: rgba(255, 255, 255, 0.68);
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(1.25rem, 4vw, 3rem);
}

.note-card {
  overflow: hidden;
  border: 1px solid var(--sand-200);
  border-radius: var(--radius-lg);
  background: var(--white);
  box-shadow: var(--shadow-sm);
}

.note-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.note-card > div {
  padding: clamp(1.5rem, 4vw, 2.75rem);
}

.note-card .eyebrow {
  margin: 0;
  color: var(--clay-600);
}

.note-card h2 {
  margin: 0.75rem 0 1rem;
  font-family: var(--display);
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.08;
}

.note-card p:last-child {
  margin: 0;
  color: var(--muted);
}

.notes-cta {
  padding-block: clamp(4.5rem, 9vw, 8rem);
  background: var(--cream-100);
  text-align: center;
}

.notes-cta .eyebrow {
  color: var(--clay-600);
}

.notes-cta h2 {
  max-width: 17ch;
  margin: 1rem auto 2rem;
  font-family: var(--display);
  font-size: clamp(2.4rem, 6vw, 5rem);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1.06;
}

@media (max-width: 700px) {
  .notes-grid {
    grid-template-columns: 1fr;
  }

  .note-card {
    border-radius: var(--radius-md);
  }
}
</style>
