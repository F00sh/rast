<template>
  <section id="about" class="section about" aria-labelledby="about-title">
    <div class="shell">
      <div class="about-intro" data-reveal>
        <div>
          <p class="section-kicker">O nama</p>
          <h2 id="about-title" class="section-title">Vrtovi koji rastu s vama.</h2>
        </div>
        <p class="lead">
          Rast je tim specijaliziran za uređenje okućnica, vrtova i zelenih površina. Svaki prostor promatramo kao cjelinu — od uvjeta terena i svakodnevnih potreba do dojma koji želite osjetiti kada izađete van.
        </p>
      </div>

      <figure class="about-hero" data-reveal="scale">
        <picture>
          <source
            type="image/webp"
            srcset="/img/optimized/team-900.webp 900w, /img/optimized/team-1600.webp 1600w"
            sizes="(max-width: 760px) 100vw, 1200px"
          />
          <img
            src="/img/optimized/team-1600.webp"
            width="1600"
            height="1119"
            loading="lazy"
            alt="Tim Rasta tijekom sadnje na uređenoj okućnici"
          />
        </picture>
        <figcaption>Stručna izvedba, od pripreme terena do završnog detalja.</figcaption>
      </figure>

      <div class="about-values">
        <article v-for="(value, index) in values" :key="value.title" data-reveal :data-reveal-delay="index * 70">
          <span>0{{ index + 1 }}</span>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </article>
      </div>

      <div class="about-story">
        <div class="story-image" data-reveal="left">
          <img
            src="/img/optimized/about-detail-1400.webp"
            width="1400"
            height="1152"
            loading="lazy"
            alt="Detalj pažljivo uređenog vrta s raznolikim biljem"
          />
        </div>
        <div class="story-copy" data-reveal="right">
          <p class="eyebrow">Iskustvo na svakom terenu</p>
          <h3>Praktična rješenja, prirodan rezultat.</h3>
          <p>
            Iskustvo na različitim projektima pomaže nam pronaći optimalno rješenje i kada je teren zahtjevan ili nepristupačan. Moderna oprema ubrzava rad, ali pažnja prema prostoru ostaje ručna i precizna.
          </p>
          <p>
            Putujemo diljem Hrvatske i susjednih zemalja kako bi kvalitetno uređenje zelenih površina bilo dostupno projektima svih veličina.
          </p>
          <NuxtLink class="text-link" to="/#kontakt">Razgovarajmo o vašem prostoru <span aria-hidden="true">→</span></NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const values = [
  { title: 'Stručnost', text: 'Znanje, iskustvo i pažnja prema svakom detalju.' },
  { title: 'Učinkovitost', text: 'Dobro organizirana i pouzdana izvedba radova.' },
  { title: 'Oprema', text: 'Moderni alati za precizniji i sigurniji rezultat.' },
  { title: 'Prilagodba', text: 'Rješenje koje odgovara prostoru i načinu života.' },
]
</script>

<style scoped>
.about {
  overflow: hidden;
  background: var(--cream-50);
}

.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(18rem, 0.8fr);
  align-items: end;
  gap: clamp(2rem, 8vw, 8rem);
}

.about-intro .lead {
  margin: 0;
}

.about-hero {
  position: relative;
  margin: clamp(3rem, 6vw, 5.5rem) 0 0;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--sand-200);
}

.about-hero img {
  width: 100%;
  height: clamp(23rem, 56vw, 42rem);
  object-fit: cover;
  object-position: center 58%;
}

.about-hero figcaption {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  max-width: 20rem;
  border-radius: 999px;
  background: rgba(184, 74, 36, 0.92);
  color: var(--white);
  padding: 0.8rem 1rem;
  font-size: 0.7rem;
  line-height: 1.45;
  backdrop-filter: blur(10px);
}

.about-values {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-bottom: 1px solid var(--sand-200);
  margin-top: 1.5rem;
}

.about-values article {
  min-width: 0;
  border-right: 1px solid var(--sand-200);
  padding: 2rem clamp(1rem, 2.5vw, 2rem);
  box-shadow: inset 0 3px 0 transparent;
  transition: background-color 180ms ease, box-shadow 180ms ease;
}

.about-values article:hover {
  background: var(--clay-100);
  box-shadow: inset 0 3px 0 var(--clay-500);
}

.about-values article:first-child {
  padding-left: 0;
}

.about-values article:last-child {
  border-right: 0;
}

.about-values span {
  color: var(--clay-600);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.about-values h3 {
  margin: 0.65rem 0 0.35rem;
  font-family: var(--display);
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: -0.03em;
}

.about-values p {
  margin: 0;
  color: var(--muted);
  font-size: 0.82rem;
  line-height: 1.7;
}

.about-story {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(20rem, 1fr);
  align-items: center;
  gap: clamp(2.5rem, 8vw, 8rem);
  padding-top: clamp(4rem, 9vw, 8rem);
}

.story-image {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--sand-200);
}

.story-image img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.story-copy .eyebrow {
  color: var(--clay-600);
}

.story-copy h3 {
  max-width: 15ch;
  margin: 1rem 0 1.4rem;
  font-family: var(--display);
  font-size: clamp(2.1rem, 4.4vw, 4rem);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1.06;
}

.story-copy p:not(.eyebrow) {
  max-width: 38rem;
  margin: 0 0 1rem;
  color: var(--muted);
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  border-bottom: 1px solid var(--forest-900);
  margin-top: 1rem;
  padding-bottom: 0.2rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-decoration: none;
  text-transform: uppercase;
}

@media (max-width: 980px) {
  .about-intro,
  .about-story {
    grid-template-columns: 1fr;
  }

  .about-intro .lead {
    margin: 0;
  }

  .about-values {
    grid-template-columns: repeat(2, 1fr);
  }

  .about-values article:nth-child(2) {
    border-right: 0;
  }

  .about-values article:nth-child(-n + 2) {
    border-bottom: 1px solid var(--sand-200);
  }

  .about-values article:nth-child(3) {
    padding-left: 0;
  }

  .story-image {
    width: min(100%, 38rem);
  }
}

@media (max-width: 520px) {
  .about-hero {
    border-radius: var(--radius-md);
  }

  .about-hero img {
    height: 27rem;
  }

  .about-hero figcaption {
    right: 0.65rem;
    bottom: 0.65rem;
    left: 0.65rem;
    max-width: none;
    border-radius: var(--radius-sm);
  }

  .about-values {
    grid-template-columns: 1fr;
  }

  .about-values article {
    border-right: 0;
    border-bottom: 1px solid var(--sand-200);
    padding-inline: 0;
  }

  .about-values article:last-child {
    border-bottom: 0;
  }
}
</style>
