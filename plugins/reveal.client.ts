export default defineNuxtPlugin((nuxtApp) => {
  const root = document.documentElement
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  root.classList.add('reveal-ready')

  let observer: IntersectionObserver | null = null

  if (!reducedMotion) {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
  }

  function observePage() {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')

    elements.forEach((element) => {
      const requestedDelay = Number(element.dataset.revealDelay || 0)
      const delay = Number.isFinite(requestedDelay) ? Math.min(Math.max(requestedDelay, 0), 240) : 0

      element.style.setProperty('--reveal-delay', `${delay}ms`)

      if (reducedMotion) element.classList.add('is-visible')
      else observer?.observe(element)
    })
  }

  nuxtApp.hook('app:mounted', observePage)
  nuxtApp.hook('page:finish', () => {
    requestAnimationFrame(observePage)
  })
})
