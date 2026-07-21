<template>
  <footer class="footer">
    <div class="shell footer-main">
      <NuxtLink to="/#Header" class="footer-brand" aria-label="Rast — na vrh stranice">
        <img src="/img/logo_round_light.svg" width="100" height="100" alt="" />
        <div>
          <strong>Rast</strong>
          <span>Vaš partner u uređenju okućnica</span>
        </div>
      </NuxtLink>

      <nav aria-label="Navigacija u podnožju">
        <NuxtLink to="/#about">O nama</NuxtLink>
        <NuxtLink to="/#usluge">Usluge</NuxtLink>
        <NuxtLink to="/#galerija">Galerija</NuxtLink>
        <NuxtLink to="/#kontakt">Kontakt</NuxtLink>
      </nav>

      <div class="footer-contact">
        <span>Razgovarajmo o projektu</span>
        <a href="mailto:info@rast.hr">info@rast.hr</a>
      </div>
    </div>

    <div class="shell footer-bottom">
      <span>© {{ year }} Rast. Sva prava pridržana.</span>
      <NuxtLink to="/#Header">Na vrh <span aria-hidden="true">↑</span></NuxtLink>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  border-top: 0.4rem solid var(--clay-500);
  background: var(--forest-950);
  color: var(--white);
  padding: clamp(3.5rem, 7vw, 6rem) 0 1.5rem;
}

.footer-main {
  display: grid;
  grid-template-columns: 1.2fr 0.7fr 1fr;
  gap: 3rem;
  align-items: start;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 1.1rem;
  text-decoration: none;
}

.footer-brand img {
  width: 4.5rem;
  height: 4.5rem;
}

.footer-brand strong {
  display: block;
  font-family: var(--display);
  font-size: 2.4rem;
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1;
}

.footer-brand span,
.footer-contact > span {
  display: block;
  margin-top: 0.45rem;
  color: rgba(255, 255, 255, 0.52);
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  line-height: 1.5;
  text-transform: uppercase;
}

.footer nav {
  display: grid;
  gap: 0.7rem;
}

.footer nav a,
.footer-bottom a {
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.75rem;
  text-decoration: none;
  transition: color 180ms ease;
}

.footer nav a:hover,
.footer-bottom a:hover {
  color: var(--white);
}

.footer-contact a {
  display: inline-block;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
  margin-top: 0.8rem;
  font-family: var(--display);
  font-size: clamp(1.5rem, 3vw, 2.3rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  line-height: 1.2;
  text-decoration: none;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  margin-top: 4rem;
  padding-top: 1.5rem;
  color: rgba(255, 255, 255, 0.42);
  font-size: 0.65rem;
}

@media (max-width: 760px) {
  .footer-main {
    grid-template-columns: 1fr 1fr;
  }

  .footer-brand {
    grid-column: 1 / -1;
  }
}

@media (max-width: 520px) {
  .footer-main {
    grid-template-columns: 1fr;
  }

  .footer-brand {
    grid-column: auto;
  }

  .footer-bottom {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.75rem;
  }
}
</style>
