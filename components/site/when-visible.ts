function viewportBox() {
  const view = window.visualViewport
  if (view && view.height > 1 && view.width > 1) {
    return {
      top: view.offsetTop,
      bottom: view.offsetTop + view.height,
      left: view.offsetLeft,
      right: view.offsetLeft + view.width,
    }
  }

  return {
    top: 0,
    bottom: window.innerHeight,
    left: 0,
    right: window.innerWidth,
  }
}

function inViewport(node: HTMLElement) {
  const rect = node.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return false
  const view = viewportBox()
  return rect.bottom > view.top && rect.top < view.bottom && rect.right > view.left && rect.left < view.right
}

function isPainted(node: HTMLElement) {
  let opacity = 1
  let current: HTMLElement | null = node

  while (current && current !== document.documentElement) {
    const style = window.getComputedStyle(current)
    if (style.display === 'none' || style.visibility === 'hidden') return false
    const next = Number.parseFloat(style.opacity)
    if (Number.isFinite(next)) opacity *= next
    current = current.parentElement
  }

  return opacity >= 0.2
}

function revealReady(node: HTMLElement) {
  const reveal = node.closest('.reveal')
  return !reveal || reveal.getAttribute('data-visible') === 'true'
}

export function whenVisible(node: HTMLElement, onVisible: () => void) {
  let done = false
  let frame = 0
  let fallback = 0
  let readySince = 0

  const finish = () => {
    if (done) return
    done = true
    cleanup()
    onVisible()
  }

  const check = () => {
    if (done) return
    if (inViewport(node) && isPainted(node)) finish()
  }

  const observer = new IntersectionObserver(() => check(), { threshold: [0, 0.01, 0.25] })
  observer.observe(node)
  window.addEventListener('scroll', check, { passive: true, capture: true })
  window.addEventListener('resize', check)
  window.visualViewport?.addEventListener('resize', check)
  window.visualViewport?.addEventListener('scroll', check)

  const poll = () => {
    if (done) return
    check()
    if (!done) frame = window.requestAnimationFrame(poll)
  }
  frame = window.requestAnimationFrame(poll)

  fallback = window.setInterval(() => {
    if (done) return
    if (!inViewport(node) || !revealReady(node)) {
      readySince = 0
      return
    }
    if (!readySince) readySince = Date.now()
    if (isPainted(node) || Date.now() - readySince > 900) finish()
  }, 180)

  check()

  function cleanup() {
    observer.disconnect()
    window.removeEventListener('scroll', check, true)
    window.removeEventListener('resize', check)
    window.visualViewport?.removeEventListener('resize', check)
    window.visualViewport?.removeEventListener('scroll', check)
    window.cancelAnimationFrame(frame)
    window.clearInterval(fallback)
  }

  return cleanup
}
