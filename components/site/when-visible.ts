function isReady(node: HTMLElement) {
  const rect = node.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return false

  const view = window.visualViewport
  const viewTop = view?.offsetTop ?? 0
  const viewBottom = viewTop + (view?.height ?? window.innerHeight)
  const viewLeft = view?.offsetLeft ?? 0
  const viewRight = viewLeft + (view?.width ?? window.innerWidth)
  const visibleHeight = Math.min(rect.bottom, viewBottom) - Math.max(rect.top, viewTop)
  const visibleWidth = Math.min(rect.right, viewRight) - Math.max(rect.left, viewLeft)
  if (visibleHeight <= 0 || visibleWidth <= 0) return false

  let opacity = 1
  let current: HTMLElement | null = node
  while (current && current !== document.body) {
    const style = window.getComputedStyle(current)
    if (style.display === 'none' || style.visibility === 'hidden') return false
    opacity *= Number.parseFloat(style.opacity)
    if (opacity < 0.35) return false
    current = current.parentElement
  }

  return true
}

export function whenVisible(node: HTMLElement, onVisible: () => void) {
  let done = false
  let frame = 0

  const tick = () => {
    if (done) return
    if (isReady(node)) {
      done = true
      onVisible()
      return
    }
    frame = window.requestAnimationFrame(tick)
  }

  frame = window.requestAnimationFrame(tick)

  return () => {
    done = true
    window.cancelAnimationFrame(frame)
  }
}
