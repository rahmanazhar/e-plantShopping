/**
 * Shared footer. Declared once so the landing page and the two shop pages
 * cannot drift apart on wording.
 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-bone-300 bg-bone-50 px-5 py-6 text-center text-sm text-bark-600">
      <p>
        Paradise Nursery — grown with care since 1998. This is a student
        project; no plants will actually be shipped.
      </p>
    </footer>
  )
}
