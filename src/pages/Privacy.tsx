import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Privacy() {
  useDocumentTitle('Privacy Policy')
  return (
    <div className="card space-y-3">
      <h2 className="text-2xl md:text-3xl font-bold">Privacy Policy</h2>
      <p className="text-neutral-300">We respect your privacy. We do not collect personal data beyond basic analytics to improve the site. If you contact us, we will only use your email to respond.</p>
      <p className="text-neutral-400 text-sm">For queries, email hello@mateinstyle.com</p>
    </div>
  )
}
