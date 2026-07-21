<template>
  <section id="Header" class="hero" aria-labelledby="hero-title">
    <div class="hero-media">
      <picture>
        <source
          type="image/webp"
          srcset="/img/optimized/hero-900.webp 900w, /img/optimized/hero-1600.webp 1600w"
          sizes="100vw"
        />
        <img
          src="/img/optimized/hero-1600.webp"
          width="1600"
          height="1067"
          alt="Uređen mediteranski vrt uz suvremenu kuću"
          fetchpriority="high"
        />
      </picture>
    </div>

    <div class="hero-content">
      <div class="hero-main">
        <div class="hero-copy">
          <p class="hero-kicker">Hortikultura · Hrvatska i regija</p>
          <h1 id="hero-title" class="display-title">Priroda, oblikovana za život.</h1>
          <p class="hero-lead">
            Od prvog nacrta do posljednje sadnice stvaramo i održavamo zelene prostore koji su lijepi, funkcionalni i dugotrajni.
          </p>
          <div class="hero-actions">
            <NuxtLink class="button button-primary" to="/#kontakt">
              Započnimo projekt <span aria-hidden="true">↗</span>
            </NuxtLink>
            <NuxtLink class="button hero-secondary" to="/#galerija">Pogledajte radove</NuxtLink>
          </div>
        </div>

        <img
          class="hero-brand"
          src="/img/logo_new_img.svg"
          width="1024"
          height="1024"
          alt="Rast hortikultura — vaš partner u uređenju okućnice"
        />
      </div>

      <ul class="hero-facts" aria-label="Naše prednosti">
        <li><strong>01</strong><span>Projektiranje i izvedba</span></li>
        <li><strong>02</strong><span>Održavanje i njega</span></li>
        <li><strong>03</strong><span>Projekti svih veličina</span></li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: max(48rem, 100svh);
  overflow: hidden;
  padding-top: 5rem;
  background: var(--forest-900);
  color: var(--white);
}

.hero-media {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: var(--forest-800);
}

.hero-media picture,
.hero-media img {
  width: 100%;
  height: 100%;
}

.hero-media img {
  object-fit: cover;
  object-position: 58% center;
}

.hero-media::after {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(8, 30, 25, 0.94) 0%, rgba(8, 30, 25, 0.78) 38%, rgba(8, 30, 25, 0.34) 68%, rgba(8, 30, 25, 0.12) 100%),
    linear-gradient(0deg, rgba(8, 30, 25, 0.65) 0%, transparent 48%);
  content: "";
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  width: min(calc(100% - 2rem), var(--container));
  min-height: calc(max(48rem, 100svh) - 5rem);
  flex-direction: column;
  justify-content: space-between;
  margin-inline: auto;
  padding: clamp(4rem, 7vw, 6.5rem) 0 2.4rem;
}

.hero-content::before {
  position: absolute;
  top: clamp(4rem, 7vw, 6.5rem);
  left: -1rem;
  width: 0.25rem;
  height: 6rem;
  border-radius: 999px;
  background: var(--clay-500);
  content: "";
}

.hero-main {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 0.62fr);
  align-items: center;
  gap: clamp(3rem, 7vw, 7rem);
}

.hero-copy {
  max-width: 42rem;
}

.hero-brand {
  display: block;
  width: min(100%, 22rem);
  height: auto;
  justify-self: end;
}

.hero-kicker {
  margin: 0 0 1.5rem;
  color: var(--leaf-400);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.hero .display-title {
  max-width: 10ch;
  font-size: clamp(3.1rem, 7vw, 6.4rem);
}

.hero-lead {
  max-width: 34rem;
  margin: 1.75rem 0 0;
  color: rgba(255, 254, 249, 0.78);
  font-size: clamp(1rem, 1.5vw, 1.16rem);
  font-weight: 300;
  line-height: 1.85;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 2.2rem;
}

.hero-secondary {
  border-color: rgba(255, 255, 255, 0.4);
  color: var(--white);
}

.hero-secondary:hover {
  border-color: var(--white);
  background: var(--white);
  color: var(--forest-900);
}

.hero-facts {
  display: grid;
  width: min(100%, 47rem);
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: 4rem 0 0;
  padding: 0;
  list-style: none;
}

.hero-facts li {
  border-top: 1px solid rgba(255, 255, 255, 0.25);
  padding-top: 0.9rem;
}

.hero-facts strong {
  display: block;
  margin-bottom: 0.35rem;
  color: var(--clay-500);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.1em;
}

.hero-facts span {
  color: rgba(255, 254, 249, 0.78);
  font-size: 0.72rem;
  font-weight: 400;
  line-height: 1.5;
}

@media (max-width: 960px) {
  .hero-main {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .hero-brand {
    width: 9rem;
    grid-row: 1;
    justify-self: start;
  }

  .hero-copy {
    grid-row: 2;
  }
}

@media (max-width: 760px) {
  .hero {
    padding-top: 4.5rem;
  }

  .hero-media img {
    object-position: 64% center;
  }

  .hero-media::after {
    background:
      linear-gradient(90deg, rgba(8, 30, 25, 0.92) 0%, rgba(8, 30, 25, 0.66) 75%, rgba(8, 30, 25, 0.36) 100%),
      linear-gradient(0deg, rgba(8, 30, 25, 0.75) 0%, transparent 48%);
  }

  .hero-content {
    width: calc(100% - 1.25rem);
    min-height: calc(max(50rem, 100svh) - 4.5rem);
    padding: 2.75rem 0 1.5rem;
  }

  .hero-content::before {
    top: 2.75rem;
    left: -0.625rem;
  }

  .hero-brand {
    width: 7.5rem;
  }

  .hero .display-title {
    max-width: 11ch;
    font-size: clamp(2.75rem, 13vw, 4.2rem);
  }
}

@media (max-width: 560px) {
  .hero-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .hero-actions .button {
    width: 100%;
  }

  .hero-facts {
    gap: 0.55rem;
    margin-top: 3rem;
  }

  .hero-facts span {
    font-size: 0.65rem;
  }
}
</style>
