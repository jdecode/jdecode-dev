import { onBeforeUnmount, onMounted } from 'vue'

/**
 * Smooth scrolling for same-page anchor links, asked for per click.
 *
 * This exists so `scroll-behavior: smooth` does not have to sit on `<html>`, where it applies
 * to every scroll on the page including middle-click autoscroll — which arrives as a stream of
 * small steps, each one cancelling the animation the last one started, and ends up delivering
 * about half the input in lurches. See the note in style.css.
 *
 * One delegated listener covers every `<a href="#…">` on the page, present and future.
 */
export function useSmoothAnchors() {
  function onClick(event) {
    // Leave anything the page has already handled, and any click that means "open elsewhere":
    // modified clicks are the browser's to interpret, not ours. Middle clicks arrive as
    // `auxclick` rather than `click`, so they never reach here in the first place.
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
    if (!link || link.target === '_blank') return

    const id = decodeURIComponent(link.getAttribute('href').slice(1))
    const target = id && document.getElementById(id)
    if (!target) return

    event.preventDefault()

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })

    // Keep the two things the browser's own anchor handling would have done: put the hash in
    // the URL so the link stays copyable and the back button still works, and move focus to
    // the target so a keyboard user carries on from there rather than the top of the page.
    history.pushState(null, '', `#${id}`)
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }

  onMounted(() => document.addEventListener('click', onClick))
  onBeforeUnmount(() => document.removeEventListener('click', onClick))
}
