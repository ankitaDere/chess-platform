import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="card text-center space-y-3">
      <h2 className="text-2xl md:text-3xl font-bold">Page Not Found</h2>
      <p className="text-neutral-300">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn btn-primary w-full sm:w-auto">Go Home</Link>
    </div>
  )
}
