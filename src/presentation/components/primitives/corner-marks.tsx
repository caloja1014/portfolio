/**
 * The four registration marks a blueprint object wears.
 *
 * The design system styles these as `.blueprint > .corner`, a direct-child
 * selector, so this must be rendered as an immediate child of the element
 * carrying `.blueprint` — hence a fragment rather than a wrapper.
 */
export function CornerMarks() {
  return (
    <>
      <i aria-hidden="true" className="corner tl" />
      <i aria-hidden="true" className="corner tr" />
      <i aria-hidden="true" className="corner bl" />
      <i aria-hidden="true" className="corner br" />
    </>
  )
}
