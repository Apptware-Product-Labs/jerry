// Jerry's site: the hero reveal, section entrances, the typed example, the switches and the replay zoom.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

requestAnimationFrame(() => document.querySelector('.hero')?.classList.add('is-in'))

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target) }
}, { rootMargin: '0px 0px -12% 0px' })
// Siblings that enter together are staggered in reading order, 75ms apart.
document.querySelectorAll('.reveal').forEach((el) => {
  const group = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'))
  el.style.transitionDelay = `${Math.min(group.indexOf(el), 5) * 75}ms`
  seen.observe(el)
})

// The typed example: a few known flows, and a plan for anything else.
const EXAMPLES = {
  'check the coupon at checkout': [['pass', 'Coupon SAVE10 takes 10% off the subtotal'], ['fail', 'The total keeps the discount after the coupon is removed'], ['block', 'Expired coupon message: no expired coupon in the test data']],
  'verify ticket SHOP-12': [['fail', 'Cart total for 2 Trail Mugs is $40, expected $36'], ['pass', 'Checkout places an order and shows its number'], ['fail', 'Quantity field accepts 0 and keeps the item in the cart']],
  'sign up with a new account': [['pass', 'Account created with a test email from the Vault'], ['pass', 'The welcome email arrives with a working link'], ['fail', 'The password rule is shown only after submitting']],
  'search for a mug': [['pass', 'Searching “mug” lists the 4 mugs in the catalogue'], ['fail', 'Searching “zzz” shows a blank page instead of “No results”'], ['pass', 'Filters keep the search term']],
}
const LABEL = { pass: 'Passed', fail: 'Failed', block: 'Blocked', plan: 'To check' }
const input = document.getElementById('ask')
const list = document.getElementById('checks')
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const render = (text) => {
  const key = text.trim().toLowerCase()
  const known = Object.entries(EXAMPLES).find(([k]) => k.toLowerCase() === key)?.[1]
  const rows = known ?? (key ? [['plan', `Open the app and find where to ${esc(text.trim())}`], ['plan', `Do it as a user would, with a test account`], ['plan', 'Check what should happen, and what should not']] : [])
  list.innerHTML = rows.map(([s, t]) => `<li class="check check--${s}"><span class="check__state">${LABEL[s]}</span><span class="check__text">${known ? esc(t) : t}</span></li>`).join('')
}
let timer
input?.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => render(input.value), 250) })
document.querySelectorAll('[data-ask]').forEach((b) => b.addEventListener('click', () => { input.value = b.dataset.ask; render(b.dataset.ask); input.focus() }))

// Switches: each band fills with its colour when on.
document.querySelectorAll('.switch').forEach((sw) => sw.addEventListener('click', () => {
  const on = sw.getAttribute('aria-checked') !== 'true'
  sw.setAttribute('aria-checked', String(on))
  sw.closest('.band').classList.toggle('is-on', on)
}))

// The replay picture settles from a slight zoom as it scrolls through the view.
const pic = document.querySelector('.replay__pic img')
if (pic && !reduce) {
  const tick = () => {
    const r = pic.parentElement.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, 1 - r.top / innerHeight))
    pic.style.setProperty('--zoom', (1.08 - 0.08 * p).toFixed(4))
  }
  addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true })
  tick()
}
