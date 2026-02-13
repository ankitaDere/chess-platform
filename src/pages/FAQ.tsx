import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function FAQ() {
  useDocumentTitle('FAQ')
  return (
    <div className="card space-y-4">
      <h2 className="text-2xl md:text-3xl font-bold">Frequently Asked Questions</h2>
      <div>
        <div className="font-semibold">What is a trap?</div>
        <p className="text-neutral-300">A trap is a tactical idea hidden in a line that punishes common mistakes. We teach smart, stylish traps that are quick to learn and fun to play.</p>
      </div>
      <div>
        <div className="font-semibold">How hard are these?</div>
        <p className="text-neutral-300">We label traps by level and provide quick context. Most take 2–3 minutes to learn.</p>
      </div>
      <div>
        <div className="font-semibold">Do I need an account?</div>
        <p className="text-neutral-300">No. Save favorites in your browser and return anytime.</p>
      </div>
    </div>
  )
}
