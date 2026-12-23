// Jerry's website. Nothing here is needed to read the page.
;(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)')
  const $ = (id) => document.getElementById(id)

  // Things rise in once, one after another within a section.
  const shy = [...document.querySelectorAll('[data-reveal]')]
  for (const el of shy) el.style.setProperty('--d', [...el.parentElement.children].filter((x) => x.hasAttribute('data-reveal')).indexOf(el) % 4)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 })
    shy.forEach((el) => io.observe(el))
  } else shy.forEach((el) => el.classList.add('is-in'))

  // The download for this computer. A phone gets the list instead.
  const ua = navigator.userAgent
  const os = /Android|iPhone|iPad|Mobile/i.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'phone' : /Win/i.test(ua) ? 'win' : /Linux|X11/i.test(ua) ? 'linux' : 'mac'
  const name = { mac: 'Mac', win: 'Windows', linux: 'Linux' }[os]
  const get = document.querySelector('[data-get]')
  const word = document.querySelector('[data-get-link]')
  const file = document.querySelector(`[data-os="${os}"]`)
  if (get && os === 'phone') {
    get.textContent = 'See the downloads'
    get.href = '#download'
    word.href = `${document.querySelector('.get__all a:last-child').href}`
    word.querySelector('[data-get-what]').textContent = 'Jerry runs on a computer. Opens the downloads for Mac, Windows and Linux.'
  } else if (get && file) {
    get.textContent = `Download for ${name}`
    get.href = word.href = file.href
    word.querySelector('[data-get-what]').textContent = `Downloads Jerry for ${name}, ${{ mac: 'about 100', win: 'about 130', linux: 'about 140' }[os]} MB. Free.`
  }

  // Panels that open sideways.
  const panels = [...document.querySelectorAll('.acc__p')]
  panels.forEach((p) =>
    p.querySelector('button').addEventListener('click', () =>
      panels.forEach((x) => {
        x.classList.toggle('is-open', x === p)
        x.querySelector('button').setAttribute('aria-expanded', String(x === p))
      }),
    ),
  )

  // The recording plays only while it is on screen.
  const film = document.querySelector('.reel video')
  if (film) {
    if (calm.matches) film.removeAttribute('autoplay'), film.pause(), (film.controls = true)
    else if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => (e.isIntersecting ? film.play().catch(() => {}) : film.pause()), { threshold: 0.2 }).observe(film)
  }

  // A small shop with three planted bugs, and the checks that find them by using it.
  if (!$('shop')) return
  const PRICE = 12.5
  const usd = (n) => `$${n.toFixed(2)}`
  let qty = 1
  const mine = new Set()
  let busy = false
  const spot = (id) => {
    if (busy || mine.has(id)) return
    mine.add(id)
    $('try-score').textContent = mine.size === 3 ? 'You found all 3. Good nose.' : `You have found ${mine.size} of 3.`
  }
  const draw = () => {
    const sub = qty * PRICE
    const ship = sub > 25 ? 0 : 4 // bug: "from $25.00" should include $25.00
    $('qty').textContent = qty
    $('s-sub').textContent = usd(sub)
    $('s-ship').textContent = ship ? usd(ship) : 'Free'
    $('s-all').textContent = usd(sub + ship)
    if (sub === 25) spot('ship')
  }
  const set = (n) => {
    qty = Math.max(0, Math.min(9, n))
    $('receipt').textContent = 'Your receipt shows up here.'
    draw()
  }
  $('less').addEventListener('click', () => set(qty - 1))
  $('more').addEventListener('click', () => set(qty + 1))
  $('buy').addEventListener('click', () => {
    const ship = qty * PRICE > 25 ? 0 : 4
    $('receipt').textContent = `Thank you! You paid ${usd(PRICE + ship)}.` // bug: one mug, whatever the quantity; bug: none is accepted
    if (qty === 0) spot('zero')
    if (qty > 1) spot('receipt')
  })

  const read = (id) => $(id).textContent
  const wait = (ms) => new Promise((r) => setTimeout(r, calm.matches ? 0 : ms))
  const to = async (n) => {
    while (qty !== n) $(qty < n ? 'more' : 'less').click(), await wait(170)
    await wait(350)
  }
  const checks = [
    ['Two mugs cost $25.00', async () => (await to(2), [read('s-sub') === '$25.00', `The cart shows ${read('s-sub')} for 2 mugs.`])],
    ['Shipping is free from $25.00', async () => (await to(2), [read('s-ship') === 'Free', `At exactly $25.00 the cart still adds ${read('s-ship')}.`])],
    ['Shipping is free above $25.00', async () => (await to(3), [read('s-ship') === 'Free', `3 mugs, ${read('s-sub')}, shipping ${read('s-ship').toLowerCase()}.`])],
    ['The receipt matches the cart', async () => {
      await to(3)
      $('buy').click()
      const paid = /\$[\d.]+/.exec(read('receipt'))[0].replace(/\.$/, '')
      return [paid === read('s-all'), `The cart says ${read('s-all')}, the receipt says ${paid}.`]
    }],
    ['An empty order is refused', async () => {
      await to(0)
      $('buy').click()
      return [!/Thank you/.test(read('receipt')), 'With 0 mugs the shop still says “Thank you!” and takes money.']
    }],
  ]
  $('send').addEventListener('click', async () => {
    if (busy) return
    busy = true
    $('send').textContent = 'Jerry is testing…'
    $('send').setAttribute('aria-disabled', 'true')
    const rows = [...$('found').children]
    rows.forEach((li) => ((li.className = 'wait'), (li.firstChild.textContent = 'Planned'), li.querySelector('span')?.remove()))
    $('shop').classList.add('is-driven')
    let bad = 0
    for (const [i, [, run]] of checks.entries()) {
      const li = rows[i]
      li.firstChild.textContent = 'Testing'
      const [ok, note] = await run()
      if (!ok) bad++
      li.className = ok ? 'done' : 'bad'
      li.firstChild.textContent = ok ? 'Passed' : 'Failed'
      const p = document.createElement('span')
      p.textContent = note
      li.lastChild.append(p)
      await wait(420)
    }
    $('shop').classList.remove('is-driven')
    $('try-score').textContent = `Jerry found ${bad} of 3. You found ${mine.size}.`
    $('send').textContent = 'Send him again'
    $('send').removeAttribute('aria-disabled')
    busy = false
  })
  draw()
})()
