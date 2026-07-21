<template>
  <section id="galerija" class="section gallery" aria-labelledby="gallery-title">
    <div class="shell">
      <div class="gallery-header" data-reveal>
        <div>
          <p class="section-kicker">Odabrani projekti</p>
          <h2 id="gallery-title" class="section-title">Prostor prije svega treba doživjeti.</h2>
        </div>
        <p class="lead">Detalji s terena, sezonski radovi i završeni prostori kojima se rado vraćamo.</p>
      </div>

      <div class="gallery-grid">
        <button
          v-for="(image, index) in images"
          :key="image.src"
          class="gallery-item"
          data-reveal="scale"
          :data-reveal-delay="(index % 3) * 70"
          type="button"
          :class="`item-${index + 1}`"
          :aria-label="`Otvori fotografiju: ${image.alt}`"
          @click="openImage(index)"
        >
          <img
            :src="image.src"
            :alt="image.alt"
            width="900"
            height="675"
            loading="lazy"
          />
          <span aria-hidden="true">Pogledaj <b>↗</b></span>
        </button>
      </div>
    </div>

    <dialog ref="dialog" class="lightbox" @close="selectedIndex = null" @click="onBackdropClick">
      <button class="lightbox-close" type="button" aria-label="Zatvori fotografiju" @click="closeImage">×</button>
      <button class="lightbox-arrow prev" type="button" aria-label="Prethodna fotografija" @click="previousImage">←</button>
      <figure v-if="selectedImage">
        <img :src="selectedImage.src" :alt="selectedImage.alt" />
        <figcaption>{{ selectedImage.alt }}</figcaption>
      </figure>
      <button class="lightbox-arrow next" type="button" aria-label="Sljedeća fotografija" @click="nextImage">→</button>
    </dialog>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const dialog = ref<HTMLDialogElement | null>(null)
const selectedIndex = ref<number | null>(null)

const images = [
  { src: '/img/optimized/gallery-1.webp', alt: 'Berba maslina u mediteranskom masliniku' },
  { src: '/img/optimized/gallery-2.webp', alt: 'Radovi održavanja u masliniku' },
  { src: '/img/optimized/gallery-3.webp', alt: 'Ručna berba zrelih maslina' },
  { src: '/img/optimized/gallery-4.webp', alt: 'Detalj sezonskih radova na terenu' },
  { src: '/img/optimized/gallery-5.webp', alt: 'Tim tijekom berbe maslina' },
  { src: '/img/optimized/gallery-6.webp', alt: 'Uređenje prostrane zelene okućnice' },
]

const selectedImage = computed(() => selectedIndex.value === null ? null : images[selectedIndex.value])

function openImage(index: number) {
  selectedIndex.value = index
  dialog.value?.showModal()
}

function closeImage() {
  dialog.value?.close()
}

function previousImage() {
  if (selectedIndex.value === null) return
  selectedIndex.value = (selectedIndex.value - 1 + images.length) % images.length
}

function nextImage() {
  if (selectedIndex.value === null) return
  selectedIndex.value = (selectedIndex.value + 1) % images.length
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialog.value) closeImage()
}
</script>

<style scoped>
.gallery {
  background: var(--cream-100);
}

.gallery-header {
  display: flex;
  max-width: 52rem;
  flex-direction: column;
  align-items: center;
  margin-inline: auto;
  text-align: center;
}

.gallery-header .lead {
  margin: 1.5rem auto 0;
}

.gallery-header .section-title {
  max-width: 18ch;
}

.gallery-header .section-kicker::before {
  display: none;
}

.gallery-grid {
  display: grid;
  max-width: 68rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  margin: clamp(3.25rem, 7vw, 6rem) auto 0;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border: 0;
  border-radius: var(--radius-md);
  background: var(--sand-200);
  cursor: zoom-in;
  padding: 0;
  aspect-ratio: 1 / 1;
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 500ms cubic-bezier(0.2, 0.75, 0.3, 1);
}

.gallery-item:hover img {
  transform: scale(1.035);
}

.gallery-item > span {
  position: absolute;
  right: 0.8rem;
  bottom: 0.8rem;
  display: inline-flex;
  min-height: 2.6rem;
  align-items: center;
  gap: 0.65rem;
  border-radius: 999px;
  background: rgba(184, 74, 36, 0.92);
  color: var(--white);
  padding: 0.65rem 0.9rem;
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  backdrop-filter: blur(10px);
}

.gallery-item > span b {
  color: var(--white);
  font-size: 1rem;
}

.item-3 img,
.item-5 img {
  object-position: center 35%;
}

.lightbox {
  width: min(90vw, 72rem);
  max-width: none;
  max-height: 90vh;
  overflow: visible;
  border: 0;
  background: transparent;
  color: var(--white);
  padding: 0;
}

.lightbox::backdrop {
  background: rgba(6, 20, 17, 0.92);
  backdrop-filter: blur(8px);
}

.lightbox figure {
  margin: 0;
}

.lightbox figure img {
  width: 100%;
  max-height: 80vh;
  border-radius: var(--radius-md);
  object-fit: contain;
}

.lightbox figcaption {
  margin-top: 0.65rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.75rem;
  text-align: center;
}

.lightbox-close,
.lightbox-arrow {
  position: fixed;
  z-index: 2;
  display: grid;
  width: 3.2rem;
  height: 3.2rem;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  background: rgba(14, 43, 37, 0.82);
  color: var(--white);
  cursor: pointer;
}

.lightbox-close {
  top: 1rem;
  right: 1rem;
  font-size: 1.6rem;
}

.lightbox-arrow {
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.2rem;
}

.lightbox-arrow.prev { left: 1rem; }
.lightbox-arrow.next { right: 1rem; }

@media (max-width: 800px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 520px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .gallery-item {
    width: min(100%, 28rem);
    height: auto;
    margin-inline: auto;
  }

  .lightbox-arrow {
    top: auto;
    bottom: 1rem;
    transform: none;
  }
}
</style>
