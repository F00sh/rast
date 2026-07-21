<template>
  <section id="usluge" class="section services" aria-labelledby="services-title">
    <div class="shell">
      <div class="services-header" data-reveal>
        <div>
          <p class="section-kicker">Što radimo</p>
          <h2 id="services-title" class="section-title">Sve što vaš zeleni prostor treba.</h2>
        </div>
        <p class="lead">
          Jedan tim za cijeli proces — od ideje i pripreme terena do sadnje, navodnjavanja i redovitog održavanja.
        </p>
      </div>

      <div class="services-grid">
        <article v-for="(service, index) in services" :key="service.title" class="service-card" data-reveal :data-reveal-delay="(index % 3) * 80">
          <div class="service-number">0{{ index + 1 }}</div>
          <div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.text }}</p>
          </div>
          <span class="service-mark" aria-hidden="true">↗</span>
        </article>
      </div>

      <div class="services-collage" data-reveal="scale">
        <figure class="collage-main">
          <img
            src="/img/optimized/mowing-1600.webp"
            width="1600"
            height="1067"
            loading="lazy"
            alt="Profesionalno održavanje travnjaka"
          />
        </figure>
        <figure>
          <img
            src="/img/optimized/dubrava-wide-1600.webp"
            width="1600"
            height="900"
            loading="lazy"
            alt="Završeni radovi na prostranoj okućnici"
          />
        </figure>
        <aside>
          <p class="eyebrow">Od ideje do izvedbe</p>
          <blockquote>“Prostor treba izgledati dobro danas — i još bolje kako raste.”</blockquote>
          <NuxtLink class="button button-primary" to="/#kontakt">Pošaljite upit</NuxtLink>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  { title: 'Projektiranje vrtova', text: 'Plan koji usklađuje teren, bilje, funkciju i željeni karakter prostora.' },
  { title: 'Košnja i održavanje', text: 'Redovita njega travnjaka i zelenila za uredan izgled kroz cijelu sezonu.' },
  { title: 'Travni tepisi', text: 'Priprema podloge i precizno postavljanje za brz, ujednačen rezultat.' },
  { title: 'Sustavi navodnjavanja', text: 'Pouzdano i racionalno zalijevanje prilagođeno stvarnim potrebama vrta.' },
  { title: 'Sadnja biljaka i stabala', text: 'Pažljiv odabir i sadnja vrsta koje odgovaraju podneblju i prostoru.' },
  { title: 'Maslinici i zahtjevni tereni', text: 'Radovi u maslinicima, vađenje stabala i sigurno čišćenje terena.' },
]
</script>

<style scoped>
.services {
  overflow: hidden;
  background: var(--forest-950);
  color: var(--white);
}

.services::before {
  position: absolute;
  top: -16rem;
  right: -14rem;
  width: 38rem;
  height: 38rem;
  border: 1px solid rgba(134, 173, 120, 0.14);
  border-radius: 50%;
  box-shadow: 0 0 0 6rem rgba(134, 173, 120, 0.03), 0 0 0 12rem rgba(134, 173, 120, 0.02);
  content: "";
}

.services-header {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(18rem, 0.75fr);
  align-items: end;
  gap: clamp(2rem, 8vw, 8rem);
}

.services .section-kicker {
  color: var(--clay-500);
}

.services .lead {
  margin: 0;
  color: rgba(255, 254, 249, 0.65);
}

.services-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: clamp(3.25rem, 7vw, 6rem);
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  border-left: 1px solid rgba(255, 255, 255, 0.14);
}

.service-card {
  position: relative;
  display: flex;
  min-height: 18rem;
  flex-direction: column;
  justify-content: space-between;
  border-right: 1px solid rgba(255, 255, 255, 0.14);
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  padding: clamp(1.4rem, 3vw, 2.3rem);
  transition: background-color 180ms ease;
}

.service-card:hover {
  background: rgba(214, 106, 58, 0.13);
  box-shadow: inset 0 4px 0 var(--clay-500);
}

.service-number {
  color: var(--clay-500);
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.service-card h3 {
  max-width: 17ch;
  margin: 3rem 0 0.7rem;
  font-family: var(--display);
  font-size: clamp(1.45rem, 2.4vw, 2rem);
  font-weight: 500;
  letter-spacing: -0.045em;
  line-height: 1.12;
}

.service-card p {
  max-width: 30rem;
  margin: 0;
  color: rgba(255, 254, 249, 0.6);
  font-size: 0.82rem;
  font-weight: 300;
  line-height: 1.7;
}

.service-mark {
  position: absolute;
  top: 1.7rem;
  right: 1.7rem;
  color: var(--clay-500);
  font-size: 1.2rem;
}

.services-collage {
  display: grid;
  grid-template-columns: 1.55fr 0.9fr;
  grid-template-rows: 1fr auto;
  gap: 0.85rem;
  margin-top: clamp(3rem, 7vw, 6rem);
}

.services-collage figure {
  min-height: 20rem;
  margin: 0;
  overflow: hidden;
  border-radius: var(--radius-md);
}

.services-collage img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.collage-main {
  grid-row: 1 / 3;
}

.services-collage aside {
  border-radius: var(--radius-md);
  background: var(--clay-500);
  color: var(--white);
  padding: clamp(1.5rem, 4vw, 3.5rem);
}

.services-collage aside .eyebrow {
  margin: 0;
  color: var(--forest-950);
}

.services-collage blockquote {
  max-width: 18ch;
  margin: 1rem 0 1.8rem;
  font-family: var(--display);
  font-size: clamp(1.65rem, 3vw, 2.55rem);
  font-weight: 500;
  letter-spacing: -0.05em;
  line-height: 1.12;
}

.services-collage aside .button {
  background: var(--forest-950);
}

@media (max-width: 980px) {
  .services-header,
  .services-collage {
    grid-template-columns: 1fr;
  }

  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .collage-main {
    grid-row: auto;
  }

  .services-collage figure {
    min-height: 55vw;
  }
}

@media (max-width: 540px) {
  .services-grid {
    grid-template-columns: 1fr;
  }

  .service-card {
    min-height: 15rem;
  }

  .services-collage figure {
    min-height: 22rem;
  }
}
</style>
