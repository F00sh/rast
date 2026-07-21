<template>
  <header class="site-header">
    <div class="nav-shell">
      <NuxtLink to="/#Header" class="brand" aria-label="Rast — početna">
        <img src="/img/logo_round_light.svg" width="52" height="52" alt="" />
        <span>Rast</span>
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Glavna navigacija">
        <NuxtLink v-for="item in links" :key="item.href" :to="item.href">
          {{ item.label }}
        </NuxtLink>
      </nav>

      <NuxtLink to="/#kontakt" class="nav-cta">Zatražite ponudu</NuxtLink>

      <button
        class="menu-toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        :aria-label="menuOpen ? 'Zatvori izbornik' : 'Otvori izbornik'"
        @click="menuOpen = !menuOpen"
      >
        <span :class="{ active: menuOpen }"></span>
        <span :class="{ active: menuOpen }"></span>
      </button>
    </div>

    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-nav" aria-label="Mobilna navigacija">
        <NuxtLink
          v-for="(item, index) in links"
          :key="item.href"
          :to="item.href"
          @click="closeMenu"
        >
          <span>0{{ index + 1 }}</span>{{ item.label }}
        </NuxtLink>
        <NuxtLink class="mobile-cta" to="/#kontakt" @click="closeMenu">Zatražite ponudu</NuxtLink>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const menuOpen = ref(false)
const links = [
  { href: '/#about', label: 'O nama' },
  { href: '/#usluge', label: 'Usluge' },
  { href: '/#galerija', label: 'Galerija' },
  { href: '/#kontakt', label: 'Kontakt' },
]

function closeMenu() {
  menuOpen.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeMenu()
}

watch(menuOpen, (open) => {
  if (import.meta.client) document.body.classList.toggle('menu-open', open)
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.classList.remove('menu-open')
})
</script>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(14, 43, 37, 0.88);
  color: var(--white);
  backdrop-filter: blur(18px);
}

.nav-shell {
  display: flex;
  width: min(calc(100% - 2rem), var(--container));
  height: 5rem;
  align-items: center;
  justify-content: space-between;
  margin-inline: auto;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-decoration: none;
  text-transform: uppercase;
}

.brand img {
  width: 2.8rem;
  height: 2.8rem;
}

.desktop-nav {
  display: flex;
  align-items: center;
  gap: clamp(1.25rem, 3vw, 2.6rem);
}

.desktop-nav a {
  position: relative;
  padding-block: 0.6rem;
  color: rgba(255, 254, 249, 0.76);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-decoration: none;
  text-transform: uppercase;
  transition: color 180ms ease;
}

.desktop-nav a::after {
  position: absolute;
  right: 0;
  bottom: 0.25rem;
  left: 0;
  height: 1px;
  transform: scaleX(0);
  background: var(--leaf-400);
  content: "";
  transition: transform 180ms ease;
}

.desktop-nav a:hover {
  color: var(--white);
}

.desktop-nav a:hover::after {
  transform: scaleX(1);
}

.nav-cta {
  border: 1px solid rgba(255, 255, 255, 0.32);
  border-radius: 999px;
  padding: 0.65rem 1rem;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.09em;
  text-decoration: none;
  text-transform: uppercase;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.nav-cta:hover {
  border-color: var(--clay-500);
  background: var(--clay-500);
}

.menu-toggle,
.mobile-nav {
  display: none;
}

@media (max-width: 960px) {
  .nav-shell {
    width: calc(100% - 1.25rem);
    height: 4.5rem;
  }

  .brand img {
    width: 2.5rem;
    height: 2.5rem;
  }

  .desktop-nav,
  .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: grid;
    width: 3rem;
    height: 3rem;
    place-content: center;
    gap: 0.45rem;
    border: 1px solid rgba(255, 255, 255, 0.25);
    border-radius: 50%;
    background: transparent;
  }

  .menu-toggle span {
    display: block;
    width: 1.15rem;
    height: 1px;
    background: var(--white);
    transition: transform 180ms ease;
  }

  .menu-toggle span:first-child.active {
    transform: translateY(4px) rotate(45deg);
  }

  .menu-toggle span:last-child.active {
    transform: translateY(-4px) rotate(-45deg);
  }

  .mobile-nav {
    display: flex;
    min-height: calc(100dvh - 4.5rem);
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    padding: 2rem max(1.25rem, calc((100vw - 38rem) / 2));
    background: var(--forest-950);
  }

  .mobile-nav > a:not(.mobile-cta) {
    display: flex;
    align-items: baseline;
    gap: 1.1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    padding: 1.05rem 0;
    font-family: var(--display);
    font-size: clamp(1.75rem, 8vw, 2.8rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1.05;
    text-decoration: none;
  }

  .mobile-nav > a span {
    color: var(--leaf-400);
    font-family: var(--sans);
    font-size: 0.65rem;
    letter-spacing: 0.12em;
  }

  .mobile-cta {
    align-self: flex-start;
    margin-top: 2rem;
    border-radius: 999px;
    background: var(--clay-500);
    padding: 0.9rem 1.2rem;
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-decoration: none;
    text-transform: uppercase;
  }

  .menu-enter-active,
  .menu-leave-active {
    transition: opacity 180ms ease, transform 180ms ease;
  }

  .menu-enter-from,
  .menu-leave-to {
    transform: translateY(-0.75rem);
    opacity: 0;
  }
}
</style>
