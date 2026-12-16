// Jerry's site: the live hero scene, the screen tour, the step loops and the tile entrances.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]

// Tiles rise in once as they enter the view (the first screen rises on load, in CSS).
const tiles = $$('.tile:not(.hero)')
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target) }
}, { rootMargin: '0px 0px -8% 0px' })
tiles.forEach((t) => {
  const row = tiles.filter((o) => Math.abs(o.offsetTop - t.offsetTop) < 4)
  t.style.transitionDelay = `${row.indexOf(t) * 70}ms`
  seen.observe(t)
})

// Run something only while an element is on screen.
const whileVisible = (el, on, off) => new IntersectionObserver(([e]) => (e.isIntersecting ? on() : off())).observe(el)

/* ---------- The hero scene ---------- */
const scene = $('#scene')
const stage = $('.hero__stage')
const fit = () => {
  const r = stage.getBoundingClientRect()
  scene.style.setProperty('--s', Math.min(r.width / 1000, r.height / 700).toFixed(4))
}
fit()
new ResizeObserver(fit).observe(stage)

// The real SHOP-12 session, shortened: what the agent did and what it found.
const CHECKS = [
  ['pass', '2 × Trail Mug shows Total $25.00 on /cart', 'Cart shows one row, Qty 2, Total: $25.00.'],
  ['fail', '/api/cart total equals the page total', 'GET /api/cart returns 12.5; the page shows $25.00.'],
  ['pass', 'Quantity 1 total equals the unit price', '1 × Trail Mug gives Total: $12.50.'],
  ['fail', 'The cart has a quantity control', 'The cart is read-only: no way to change Qty.'],
  ['pass', 'Large quantity (99) keeps exact cents', '99 × Trail Mug gives $1237.50.'],
  ['block', 'Coupon at checkout', 'No coupon in the test data.'],
]
const el = { status: $('#status'), spin: $('#spin'), url: $('#url'), qty: $('#qty'), add: $('#add'), checks: $('#checks'), cursor: $('#cursor'), probe: $('#probe'), cost: $('#cost'), pass: $('#c-pass'), fail: $('#c-fail'), block: $('#c-block'), n: $('#n-checks'), bugs: $('#n-bugs') }

let visible = true
let wake = null
const sleep = (ms) => new Promise((done) => {
  const t0 = performance.now()
  const tick = () => {
    if (!visible) { wake = tick; return }
    performance.now() - t0 >= ms ? done() : requestAnimationFrame(tick)
  }
  tick()
})
whileVisible(stage, () => { visible = true; const w = wake; wake = null; w?.() }, () => { visible = false })

// Positions inside the scene, in its own 1000 × 700 units.
const at = (target, dx = 0.5, dy = 0.55) => {
  const s = scene.getBoundingClientRect(), r = target.getBoundingClientRect(), k = s.width / 1000
  return [(r.left - s.left + r.width * dx) / k, (r.top - s.top + r.height * dy) / k]
}
const moveTo = async (target, dx, dy) => {
  const [x, y] = at(target, dx, dy)
  el.cursor.style.setProperty('--cx', `${x}px`)
  el.cursor.style.setProperty('--cy', `${y}px`)
  await sleep(950)
}
const click = async (btn) => {
  el.cursor.classList.remove('is-click'); void el.cursor.offsetWidth; el.cursor.classList.add('is-click')
  btn?.classList.add('is-press'); await sleep(140); btn?.classList.remove('is-press'); await sleep(260)
}
const probe = (target) => {
  const shop = $('.shop'), a = shop.getBoundingClientRect(), r = target.getBoundingClientRect(), k = scene.getBoundingClientRect().width / 1000
  Object.assign(el.probe.style, { left: `${(r.left - a.left) / k - 5}px`, top: `${(r.top - a.top) / k - 4}px`, width: `${r.width / k + 10}px`, height: `${r.height / k + 8}px` })
  el.probe.classList.add('is-on')
}
const say = (text) => { el.status.textContent = text }
let cents = 0
const spend = (c) => { cents += c; el.cost.textContent = `$${(cents / 100).toFixed(2)}` }
const counts = { pass: 0, fail: 0, block: 0 }
const addCheck = ([kind, title, note]) => {
  const li = document.createElement('li')
  li.className = kind
  li.innerHTML = `<b></b><span></span>`
  li.querySelector('b').textContent = title
  li.querySelector('span').textContent = note
  el.checks.append(li)
  while (el.checks.children.length > 5) el.checks.firstElementChild.remove()
  counts[kind]++
  el[kind].textContent = counts[kind]
  el.n.textContent = counts.pass + counts.fail + counts.block
  if (kind === 'fail') el.bugs.textContent = counts.fail
  spend(9)
}
const reset = () => {
  scene.classList.remove('is-cart')
  el.url.textContent = 'localhost:4173/shop'
  el.qty.textContent = '1'
  el.qty.classList.remove('is-focus')
  el.checks.replaceChildren()
  el.probe.classList.remove('is-on')
  el.spin.classList.remove('is-done')
  Object.keys(counts).forEach((k) => { counts[k] = 0; el[k].textContent = '0' })
  el.n.textContent = '0'; el.bugs.textContent = '0'
  cents = 0; spend(0)
}

const finalState = () => {
  scene.classList.add('is-cart')
  el.url.textContent = 'localhost:4173/cart'
  CHECKS.forEach(addCheck)
  el.spin.classList.add('is-done')
  say('Done · 2 bugs drafted for you to review')
}

async function play() {
  await sleep(2200) // the windows open first
  for (;;) {
    reset()
    say('Reading SHOP-12'); spend(4); await sleep(900)
    say('Opening /shop in the browser'); await sleep(500)
    await moveTo(el.qty, 0.3)
    await click(); el.qty.classList.add('is-focus')
    say('Setting Trail Mug quantity to 2'); await sleep(350)
    el.qty.textContent = '2'; spend(3); await sleep(500)
    el.qty.classList.remove('is-focus')
    await moveTo(el.add)
    say('Adding 2 Trail Mugs to the cart')
    await click(el.add); await sleep(250)
    scene.classList.add('is-cart'); el.url.textContent = 'localhost:4173/cart'; await sleep(700)
    say('Checking the cart total'); probe($('#cart-total')); await moveTo($('#cart-total'), 0.8)
    await sleep(500); addCheck(CHECKS[0]); await sleep(900)
    say('Calling GET /api/cart'); el.probe.classList.remove('is-on'); await sleep(1100)
    addCheck(CHECKS[1]); await sleep(900)
    say('Looking for a quantity control'); probe($('#cart-line')); await moveTo($('#cart-line'), 0.45)
    await sleep(600); addCheck(CHECKS[3]); el.probe.classList.remove('is-on'); await sleep(700)
    say('Trying quantities 1 and 99'); await sleep(900)
    addCheck(CHECKS[2]); await sleep(600); addCheck(CHECKS[4]); await sleep(700)
    say('Looking for a coupon in the test data'); await sleep(900)
    addCheck(CHECKS[5]); await sleep(400)
    el.spin.classList.add('is-done'); say('Done · 2 bugs drafted for you to review')
    await moveTo($('.dock__app--jerry'))
    await sleep(4200)
  }
}
reduce ? finalState() : play()

/* ---------- The steps: their small loops run only while in view ---------- */
$$('.step').forEach((s) => whileVisible(s, () => s.classList.add('is-live'), () => s.classList.remove('is-live')))

/* ---------- The tour ---------- */
const tour = $('.tour')
const SAY = [
  ['Every check, with the proof.', 'Passed, failed or blocked, each with the screenshots and the notes behind it.'],
  ['Bugs worth filing.', 'Severity, steps to reproduce and evidence, filed to Jira, GitHub or Linear when you say.'],
  ['Keep what worked.', 'Saved tests rerun without the AI, alone or in collections that run in parallel.'],
  ['Every step on the record.', 'Scrub through what the agent saw, and export it as a video for whoever has to see it.'],
  ['Secrets the agent never sees.', 'Test accounts and keys stay in the Vault on your Mac and are filled in for it.'],
  ['Tickets your team would write.', 'Your own template, with a live preview before anything is filed.'],
]
const tabs = $$('.tour__tabs button')
const shots = $$('.frame__screens img')
const sayEl = $('#tour-say')
const MS = 6500
let cur = 0, timer = null, inView = false, hover = false
const show = (i) => {
  cur = i
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(j === i)); const bar = t.querySelector('i'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '' })
  shots.forEach((s, j) => s.classList.toggle('is-on', j === i))
  sayEl.innerHTML = `<b></b> <span class="dim"></span>`
  sayEl.querySelector('b').textContent = SAY[i][0]
  sayEl.querySelector('span').textContent = SAY[i][1]
  schedule()
}
const schedule = () => {
  clearTimeout(timer)
  const run = inView && !hover && !reduce
  tour.classList.toggle('is-paused', !run)
  if (run) timer = setTimeout(() => show((cur + 1) % tabs.length), MS)
}
tour.style.setProperty('--tour-ms', `${MS}ms`)
tabs.forEach((t, i) => t.addEventListener('click', () => { show(i) }))
$('.tour__tabs').addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
  const i = (cur + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length
  show(i); tabs[i].focus()
})
const frame = $('.frame')
frame.addEventListener('mouseenter', () => { hover = true; schedule() })
frame.addEventListener('mouseleave', () => { hover = false; schedule() })
whileVisible(frame, () => { inView = true; schedule() }, () => { inView = false; schedule() })
// Warm the other screens once the page has settled, so switching never shows a blank.
addEventListener('load', () => setTimeout(() => shots.forEach((s) => { s.loading = 'eager' }), 1200))

// The screen frame tips back and settles flat as it scrolls into view.
if (!reduce) {
  const stageEl = $('#tour-stage')
  const tilt = () => {
    const r = stageEl.getBoundingClientRect()
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)))
    frame.style.setProperty('--tilt', ((1 - p) * 16).toFixed(2))
  }
  addEventListener('scroll', () => requestAnimationFrame(tilt), { passive: true })
  tilt()
}

/* ---------- The hero's typed line and pointer light ---------- */
const typed = $('#typed')
const ASKS = ['verify ticket SHOP-12', 'check the coupon at checkout', 'sign up with a new account', 'test the API behind the cart', 'find what broke in this release']
if (!reduce && typed) {
  let a = 0
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  ;(async () => {
    await wait(2600)
    for (;;) {
      const text = ASKS[a]
      for (let i = text.length; i >= 0; i--) { typed.textContent = text.slice(0, i); await wait(22) }
      a = (a + 1) % ASKS.length
      const next = ASKS[a]
      await wait(260)
      for (let i = 1; i <= next.length; i++) { typed.textContent = next.slice(0, i); await wait(42 + Math.random() * 40) }
      await wait(2600)
    }
  })()
}
const hero = $('#hero')
if (!reduce && hero && matchMedia('(pointer: fine)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect()
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`)
    hero.style.setProperty('--my', `${e.clientY - r.top}px`)
  })
}

/* ---------- FAQ: answers slide open and closed ---------- */
$$('.faq details').forEach((d) => {
  const summary = d.querySelector('summary')
  const body = d.querySelector('p')
  let anim = null
  summary.addEventListener('click', (e) => {
    if (reduce) return
    e.preventDefault()
    anim?.cancel()
    const opening = !d.open || d.classList.contains('is-closing')
    const from = d.offsetHeight
    if (opening) { d.classList.remove('is-closing'); d.open = true }
    const to = opening ? d.offsetHeight : summary.offsetHeight + (d.offsetHeight - d.clientHeight)
    d.classList.toggle('is-closing', !opening)
    d.style.overflow = 'hidden'
    anim = d.animate({ height: [`${from}px`, `${to}px`] }, { duration: 380, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' })
    body.animate({ opacity: opening ? [0, 1] : [1, 0], transform: opening ? ['translateY(-6px)', 'none'] : ['none', 'translateY(-6px)'] }, { duration: opening ? 380 : 220, easing: 'ease-out', fill: 'both' })
    anim.onfinish = () => {
      if (!opening) d.open = false
      d.classList.remove('is-closing')
      d.style.overflow = ''
      anim = null
    }
  })
})
