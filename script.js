gsap.registerPlugin(ScrollTrigger)

// ── NAVBAR hide/show ────────────────────────────────────────
let lastScrollY = 0
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav')
  if (window.scrollY > lastScrollY && window.scrollY > 100) {
    gsap.to(nav, { y: -100, duration: 0.4, ease: 'power2.out' })
  } else {
    gsap.to(nav, { y: 0, duration: 0.4, ease: 'power2.out' })
  }
  lastScrollY = window.scrollY
})

// ── HERO animations (on load) ───────────────────────────────
gsap.from('.badge',      { y: 30, opacity: 0, duration: 0.8, delay: 0.2, ease: 'power2.out' })
gsap.from('h1',          { y: 50, opacity: 0, duration: 1.0, delay: 0.4, ease: 'power2.out' })
gsap.from('.hero-sub',   { y: 30, opacity: 0, duration: 0.8, delay: 0.6, ease: 'power2.out' })
gsap.from('.hero-btns',  { y: 30, opacity: 0, duration: 0.8, delay: 0.8, ease: 'power2.out' })
gsap.from('.hero-stats > div', {
  y: 20, opacity: 0, duration: 0.6, delay: 1.0,
  stagger: 0.12, ease: 'power2.out'   // stats pop in one by one
})

// ── SECTION TAGS ────────────────────────────────────────────
gsap.utils.toArray('.section-tag').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 88%' },
    y: 16, opacity: 0, duration: 0.5, ease: 'power2.out'
  })
})

// ── SECTION TITLES ──────────────────────────────────────────
gsap.utils.toArray('.section-title').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    y: 40, opacity: 0, duration: 0.9, ease: 'power2.out'
  })
})

// ── SECTION SUBTITLES ───────────────────────────────────────
gsap.utils.toArray('.section-sub').forEach(el => {
  gsap.from(el, {
    scrollTrigger: { trigger: el, start: 'top 85%' },
    y: 20, opacity: 0, duration: 0.7, delay: 0.15, ease: 'power2.out'
  })
})

// ─────────────────────────────────────────────
// PROBLEM CARDS
// ─────────────────────────────────────────────

gsap.utils.toArray('.problem-card').forEach((card, i) => {

  gsap.from(card, {

    scrollTrigger: {
      trigger: card,
      start: 'top 92%',
      toggleActions: 'play none none reverse'
    },

    y: 30,
    opacity: 0.2,
    duration: 0.7,
    delay: i * 0.08,
    ease: 'power2.out',
    clearProps: 'all'

  })

})


// ─────────────────────────────────────────────
// SOLUTION BANNER
// ─────────────────────────────────────────────

gsap.from('.solution-banner', {

  scrollTrigger: {
    trigger: '.solution-banner',
    start: 'top 92%',
    toggleActions: 'play none none reverse'
  },

  y: 30,
  opacity: 0.2,
  duration: 0.8,
  ease: 'power2.out',
  clearProps: 'all'

})


// ─────────────────────────────────────────────
// FEATURE CARDS
// ─────────────────────────────────────────────

gsap.utils.toArray('.feature-card').forEach((card, i) => {

  gsap.from(card, {

    scrollTrigger: {
      trigger: card,
      start: 'top 92%',
      toggleActions: 'play none none reverse'
    },

    y: 30,
    opacity: 0.2,
    duration: 0.7,
    delay: i * 0.08,
    ease: 'power2.out',
    clearProps: 'all'

  })

})


// ─────────────────────────────────────────────
// HOW IT WORKS STEPS
// ─────────────────────────────────────────────

gsap.utils.toArray('.step').forEach((step, i) => {

  gsap.from(step, {

    scrollTrigger: {
      trigger: step,
      start: 'top 92%',
      toggleActions: 'play none none reverse'
    },

    x: -20,
    opacity: 0.2,
    duration: 0.7,
    delay: i * 0.06,
    ease: 'power2.out',
    clearProps: 'all'

  })

})


// ─────────────────────────────────────────────
// PHONE MOCKUP
// ─────────────────────────────────────────────

gsap.from('.phone-mockup', {

  scrollTrigger: {
    trigger: '.phone-mockup',
    start: 'top 92%',
    toggleActions: 'play none none reverse'
  },

  y: 30,
  opacity: 0.2,
  duration: 0.8,
  ease: 'power2.out',
  clearProps: 'all'

})


// ─────────────────────────────────────────────
// TESTIMONIAL CARDS
// ─────────────────────────────────────────────

gsap.utils.toArray('.testi-card').forEach((card, i) => {

  gsap.from(card, {

    scrollTrigger: {
      trigger: card,
      start: 'top 92%',
      toggleActions: 'play none none reverse'
    },

    y: 30,
    opacity: 0.2,
    duration: 0.7,
    delay: i * 0.08,
    ease: 'power2.out',
    clearProps: 'all'

  })

})


// ─────────────────────────────────────────────
// CTA
// ─────────────────────────────────────────────

gsap.from('.cta-inner', {

  scrollTrigger: {
    trigger: '.cta-inner',
    start: 'top 92%',
    toggleActions: 'play none none reverse'
  },

  y: 30,
  opacity: 0.2,
  duration: 0.8,
  ease: 'power2.out',
  clearProps: 'all'

})


// ─────────────────────────────────────────────
// REFRESH SCROLLTRIGGER
// ─────────────────────────────────────────────

window.addEventListener('load', () => {

  ScrollTrigger.refresh()

})

// ── FADE-UP fallback (IntersectionObserver) ─────────────────
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
}, { threshold: 0.12 })
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el))

// ── CHAT DEMO step switcher ──────────────────────────────────
const chatContent = [
  {
    ai:   'Hello! Welcome to The Grand. How can I help you today?',
    user: 'Mujhe room service chahiye, please.',
    ai2:  'Bilkul! Aapka room number kya hai? Main abhi order le leta hoon. 🍽️'
  },
  {
    ai:   'I understand your request perfectly. Let me handle that right away.',
    user: 'Can I get a spa appointment at 3 PM?',
    ai2:  "Of course! I've booked you for the Himalayan Stone Massage at 3 PM. Shall I notify your room? ✨"
  },
  {
    ai:   "I'll connect you with our front desk team with your full context.",
    user: 'I need to speak with the manager about my bill.',
    ai2:  'Understood — transferring you now. Your room details and conversation are already shared with them.'
  },
  {
    ai:   'Every interaction is logged and synced automatically.',
    user: 'What was my checkout time discussion?',
    ai2:  "Your 12 PM late checkout was confirmed at 11:05 PM last night. It's in your PMS record too. ✅"
  }
]

function setStep(i) {
  document.querySelectorAll('.step').forEach((s, j) => s.classList.toggle('active', j === i))
  const c = chatContent[i]
  document.getElementById('ai-msg').textContent  = c.ai
  document.getElementById('user-msg').textContent = c.user
  document.getElementById('ai-msg2').textContent  = c.ai2
}