// Jerry's site: each tile rises in once as it enters the view.
const tiles = document.querySelectorAll('.tile:not(.hero__intro):not(.hero__shot)')
if ('IntersectionObserver' in window) {
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target) }
  }, { rootMargin: '0px 0px -8% 0px' })
  tiles.forEach((t) => {
    // Tiles on one row enter together, 70ms apart, left to right.
    const row = [...tiles].filter((o) => Math.abs(o.offsetTop - t.offsetTop) < 4)
    t.style.transitionDelay = `${row.indexOf(t) * 70}ms`
    seen.observe(t)
  })
} else tiles.forEach((t) => t.classList.add('is-in'))
