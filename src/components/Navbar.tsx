import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="border-b border-neutral-800 bg-neutral-950/70 backdrop-blur sticky top-0 z-20">
      <div className="container-mis py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-extrabold tracking-tight">MateInStyle</Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-6 text-sm">
          <NavLink to="/traps" className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Traps</NavLink>
          <NavLink to="/traps?filter=favorites" className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Favorites</NavLink>
          <NavLink to="/ecomSection" className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Shopping</NavLink>
          <NavLink to="/playground" className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Playground</NavLink>
          <a className="nav-link" href="https://instagram.com/mateinstyle" target="_blank" rel="noreferrer">Instagram</a>
        </nav>

        {/* Mobile toggle */}
        <button aria-label="Open menu" className="md:hidden btn" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-neutral-800">
          <div className="container-mis py-3 flex flex-col gap-3">
            <NavLink to="/traps" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Traps</NavLink>
            <NavLink to="/traps?filter=favorites" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Favorites</NavLink>
            <NavLink to="/ecomSection" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Shopping</NavLink>
            <NavLink to="/playground" onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'nav-link nav-link-active' : 'nav-link'}>Playground</NavLink>
            <a className="nav-link" href="https://instagram.com/mateinstyle" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      )}
    </header>
  )
}
