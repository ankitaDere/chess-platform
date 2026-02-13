import { Outlet } from 'react-router-dom'
import { Suspense } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="container-mis py-4 md:py-6">
        <Suspense fallback={<div className="card">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
