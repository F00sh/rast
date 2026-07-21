<template>
  <section id="kontakt" class="section contact" aria-labelledby="contact-title">
    <div class="shell contact-shell">
      <div class="contact-copy" data-reveal="left">
        <p class="section-kicker">Kontakt</p>
        <h2 id="contact-title" class="section-title">Imate prostor na umu? Pretvorimo ga u plan.</h2>
        <p class="lead">
          Opišite nam lokaciju, veličinu prostora i što želite postići. Javit ćemo se kako bismo dogovorili sljedeći korak.
        </p>

        <div class="contact-details">
          <div>
            <span>E-pošta</span>
            <a href="mailto:info@rast.hr">info@rast.hr</a>
          </div>
          <div>
            <span>Područje rada</span>
            <p>Hrvatska i susjedne zemlje</p>
          </div>
        </div>
      </div>

      <form class="contact-form" data-reveal="right" @submit.prevent="prepareEmail">
        <div class="field-grid">
          <label>
            <span>Ime i prezime</span>
            <input v-model.trim="form.name" type="text" autocomplete="name" required placeholder="Vaše ime" />
          </label>
          <label>
            <span>E-pošta</span>
            <input v-model.trim="form.email" type="email" autocomplete="email" required placeholder="ime@primjer.hr" />
          </label>
        </div>

        <label>
          <span>Vrsta projekta</span>
          <select v-model="form.service" required>
            <option value="" disabled>Odaberite uslugu</option>
            <option v-for="service in services" :key="service" :value="service">{{ service }}</option>
          </select>
        </label>

        <label>
          <span>Recite nam više</span>
          <textarea
            v-model.trim="form.message"
            rows="6"
            required
            placeholder="Lokacija, približna veličina i željeni rezultat…"
          ></textarea>
        </label>

        <div class="form-footer">
          <p>Slanjem će se otvoriti vaš program za e-poštu s pripremljenom porukom.</p>
          <button class="button button-primary" type="submit">Pripremi upit <span aria-hidden="true">↗</span></button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

const services = [
  'Projektiranje vrta',
  'Uređenje i sadnja',
  'Košnja i održavanje',
  'Sustav navodnjavanja',
  'Maslinik ili zahtjevan teren',
  'Ostalo',
]

const form = reactive({ name: '', email: '', service: '', message: '' })

function prepareEmail() {
  const subject = encodeURIComponent(`Upit za projekt — ${form.service}`)
  const body = encodeURIComponent(
    `Ime i prezime: ${form.name}\nE-pošta: ${form.email}\nVrsta projekta: ${form.service}\n\nOpis projekta:\n${form.message}`
  )
  window.location.href = `mailto:info@rast.hr?subject=${subject}&body=${body}`
}
</script>

<style scoped>
.contact {
  overflow: hidden;
  background: var(--clay-500);
  color: var(--white);
}

.contact::after {
  position: absolute;
  right: -12rem;
  bottom: -18rem;
  width: 38rem;
  height: 38rem;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 50%;
  box-shadow: 0 0 0 5rem rgba(255, 255, 255, 0.025), 0 0 0 10rem rgba(255, 255, 255, 0.018);
  content: "";
  pointer-events: none;
}

.contact-shell {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(28rem, 1fr);
  gap: clamp(3rem, 9vw, 9rem);
}

.contact .section-kicker {
  color: var(--forest-950);
}

.contact .lead {
  color: rgba(255, 254, 249, 0.8);
}

.contact-details {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
  margin-top: 3rem;
  padding-top: 1.5rem;
}

.contact-details span,
.contact-form label > span {
  display: block;
  margin-bottom: 0.55rem;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.contact-details a,
.contact-details p {
  margin: 0;
  font-family: var(--sans);
  font-weight: 500;
  font-size: clamp(1.2rem, 2vw, 1.65rem);
  line-height: 1.25;
  text-decoration: none;
}

.contact-details a {
  border-bottom: 1px solid rgba(255, 255, 255, 0.45);
}

.contact-form {
  display: grid;
  gap: 1.1rem;
  border-radius: var(--radius-lg);
  background: var(--cream-50);
  box-shadow: var(--shadow-lg);
  color: var(--ink);
  padding: clamp(1.25rem, 4vw, 3rem);
}

.contact-form .field-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.contact-form label > span {
  color: var(--muted);
}

.contact-form input,
.contact-form select,
.contact-form textarea {
  width: 100%;
  border: 1px solid var(--sand-200);
  border-radius: var(--radius-sm);
  background: var(--white);
  color: var(--ink);
  padding: 0.85rem 0.95rem;
  transition: border-color 180ms ease, box-shadow 180ms ease;
}

.contact-form input,
.contact-form select {
  min-height: 3.25rem;
}

.contact-form textarea {
  resize: vertical;
}

.contact-form input::placeholder,
.contact-form textarea::placeholder {
  color: #89938f;
}

.contact-form input:focus,
.contact-form select:focus,
.contact-form textarea:focus {
  border-color: var(--leaf-600);
  box-shadow: 0 0 0 3px rgba(79, 130, 88, 0.15);
  outline: none;
}

.form-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: 0.35rem;
}

.form-footer p {
  max-width: 24rem;
  margin: 0;
  color: var(--muted);
  font-size: 0.68rem;
  line-height: 1.55;
}

.form-footer .button {
  flex: none;
  cursor: pointer;
}

@media (max-width: 930px) {
  .contact-shell {
    grid-template-columns: 1fr;
  }

  .contact-copy {
    max-width: 45rem;
  }
}

@media (max-width: 580px) {
  .contact-details,
  .contact-form .field-grid {
    grid-template-columns: 1fr;
  }

  .contact-form {
    border-radius: var(--radius-md);
  }

  .form-footer {
    align-items: stretch;
    flex-direction: column;
  }

  .form-footer .button {
    width: 100%;
  }
}
</style>
