import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Terms() {
  useDocumentTitle('Terms of Service')
  return (
    <div className="card space-y-3">
      <h2 className="text-2xl md:text-3xl font-bold">Terms of Service</h2>
      <p className="text-neutral-300">By using MateInStyle, you agree to use the content for personal improvement. We make no guarantees of outcomes. Affiliate links may earn a commission at no extra cost to you.</p>
      <p className="text-neutral-400 text-sm">If you have questions, contact hello@mateinstyle.com</p>
    </div>
  )
}
