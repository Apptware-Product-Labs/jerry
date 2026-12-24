// Jerry's site: the hero app window, the screen tour, the step loops and the tile entrances.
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

/* ---------- The hero: Jerry's SHOP-12 run plays over the real window ---------- */
const live = $('#live')
if (live) {
  // The real results of the SHOP-12 session in the screenshot.
  const RUN = [
    ['step', 'Read ticket SHOP-12', 'Cart totals and quantity rules'],
    ['step', 'Opened localhost:4173/shop', 'A real Chrome, signed in as the test user'],
    ['pass', 'S1: 2 × Trail Mug gives Total $25.00', 'One row, Qty 2, $25.00'],
    ['pass', 'S3: Quantity 1 equals the unit price', '1 × Trail Mug, Total $12.50'],
    ['fail', 'S4: API total disagrees with /cart', 'API says 12.5, the page says $25.00'],
    ['bug', 'Bug drafted: API cart total ignores quantity', 'Steps, screenshots and expected result'],
    ['pass', 'S11: Same mug added twice gives $25.00', 'Two rows, but the total is right'],
    ['fail', 'S2: Mixed cart is $49.75, API says 20.75', 'Same root cause, no new bug'],
    ['fail', 'S5: Add to cart accepts quantity 0', 'An empty line reaches the cart'],
    ['bug', 'Bug drafted: empty quantity is accepted', 'Ready for you to file'],
    ['block', 'S9: Checkout total', 'Blocked until the cart control is fixed'],
  ]
  const ICON = { pass: '✓', fail: '✕', block: '!', bug: '•', step: '→' }
  const list = $('#live-list'), count = $('#live-count'), title = $('#live-title'), bar = $('#live-bar')
  const counts = (r) => r[0] !== 'bug' && r[0] !== 'step'
  const TOTAL = RUN.filter(counts).length
  let visible = false
  whileVisible(live, () => (visible = true), () => (visible = false))
  const wait = async (ms) => { let t = 0; while (t < ms) { await new Promise((r) => setTimeout(r, 100)); if (visible && !document.hidden) t += 100 } }
  const layout = () => { let y = 0; [...list.children].reverse().forEach((li) => { li.style.transform = `translateY(${-y}px)`; y += li.offsetHeight }) }
  const add = ([kind, head, note]) => {
    const li = document.createElement('li')
    li.className = `${kind} is-new`
    li.style.transform = 'translateY(110%)'
    li.innerHTML = `<i>${ICON[kind]}</i><b></b><span></span>`
    li.querySelector('b').textContent = head
    li.querySelector('span').textContent = note
    list.append(li)
    while (list.children.length > 4) list.firstElementChild.remove()
    li.getBoundingClientRect()
    li.classList.remove('is-new')
    layout()
  }
  const setDone = (n) => { count.textContent = `${n} ${n === 1 ? 'check' : 'checks'}`; bar.style.setProperty('--p', n / TOTAL) }
  if (reduce) {
    RUN.slice(-3).forEach(add); setDone(TOTAL); live.classList.add('is-done'); title.textContent = 'Done · 2 bugs drafted'
  } else {
    ;(async () => {
      await wait(1800)
      for (;;) {
        list.textContent = ''; setDone(0); live.classList.remove('is-done'); title.textContent = 'Jerry is testing SHOP-12'
        let n = 0
        for (const r of RUN) {
          await wait(counts(r) ? 1700 : 1100)
          add(r)
          if (counts(r)) setDone(++n)
        }
        await wait(900)
        live.classList.add('is-done'); title.textContent = 'Done · 2 bugs drafted'
        await wait(4200)
      }
    })()
  }
}

/* ---------- The steps: their small loops run only while in view ---------- */
$$('.step').forEach((s) => whileVisible(s, () => s.classList.add('is-live'), () => s.classList.remove('is-live')))

/* ---------- The tour ---------- */
if ($('.tour')) {
  const tour = $('.tour')
  const SAY = [
    ['Every check, with the proof.', 'Passed, failed or blocked, each with the screenshots and the notes behind it.'],
    ['Bugs worth filing.', 'Severity, steps to reproduce and evidence, filed to Jira, GitHub, GitLab or Linear when you say.'],
    ['Keep what worked.', 'Saved tests rerun without the AI, alone or in collections that run in parallel.'],
    ['Every step on the record.', 'Scrub through what the agent saw, and export it as a video for whoever has to see it.'],
    ['Secrets the agent never sees.', 'Test accounts and keys stay in the Vault on your computer and are filled in for it.'],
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

/* ---------- Download: offer the visitor's own system ---------- */
const ua = navigator.userAgent
const phone = /iPhone|iPad|Android/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
const os = phone ? null : /Windows/.test(ua) ? 'win' : /Linux|X11/.test(ua) ? 'linux' : /Macintosh/.test(ua) ? 'mac' : null
const mine = os && $(`.get[data-os="${os}"]`)
if (mine) {
  mine.classList.add('is-mine')
  $('.pill', mine).classList.add('pill--light')
}
$$('[data-get]').forEach((a) => {
  a.href = mine ? $('.pill', mine).href : '#download'
  $('span', a).textContent = mine ? `Download for ${$('h3', mine).textContent}` : 'See the downloads'
})
// Chrome and Edge say which chip a Mac has (Safari and Firefox don't): don't offer an Intel Mac a file it can't open.
if (os === 'mac') {
  navigator.userAgentData?.getHighEntropyValues?.(['architecture']).then(({ architecture }) => {
    if (architecture !== 'x86') return
    mine.classList.replace('is-mine', 'is-intel')
    $('.pill', mine).classList.remove('pill--light')
    $('.get__not', mine).textContent = 'Your Mac has an Intel chip, so Jerry can’t run on it yet'
    $$('[data-get]').forEach((a) => {
      a.href = '#download'
      $('span', a).textContent = 'See the downloads'
    })
  }).catch(() => {})
}

/* ---------- The recording plays only while it is on screen ---------- */
const film = $('.reel video')
if (film && !reduce) whileVisible(film, () => film.play().catch(() => {}), () => film.pause())
