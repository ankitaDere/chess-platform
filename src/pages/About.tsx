import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function About() {
  useDocumentTitle('About')
  return (
    <div className="card space-y-3">
      <h2 className="text-2xl md:text-3xl font-bold">About MateInStyle</h2>
      <p className="text-neutral-300">We believe chess improvement should be sharp, stylish, and practical. MateInStyle delivers premium, bite-sized traps and tactics designed to make you dangerous over the board — fast.</p>
      <p className="text-neutral-400 text-sm">Questions? Email hello@mateinstyle.com</p>
    </div>
  )
}
