export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 mt-10">
      <div className="container-mis py-8 grid gap-6 md:grid-cols-3 text-sm text-neutral-400">
        <div>
          <div className="flex items-center gap-2 text-white font-bold">
            <img src="/favicon.svg" alt="MateInStyle logo" className="h-6 w-6" />
            MateInStyle
          </div>
          <p className="mt-2">Learn stylish chess traps and tactics. Play smart, look good.</p>
        </div>
        <div>
          <div className="text-neutral-300 font-semibold mb-2">Links</div>
          <ul className="space-y-1">
            <li><a className="nav-link" href="/traps">Traps</a></li>
            <li><a className="nav-link" href="/playground">Playground</a></li>
            <li><a className="nav-link" href="/ecomSection">Shop</a></li>
            <li><a className="nav-link" href="/about">About</a></li>
            <li><a className="nav-link" href="/faq">FAQ</a></li>
          </ul>
        </div>
        <div>
          <div className="text-neutral-300 font-semibold mb-2">Connect</div>
          <ul className="space-y-1">
            <li><a className="nav-link" href="https://instagram.com/mateinstyle" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a className="nav-link" href="mailto:hello@mateinstyle.com">Email</a></li>
            <li><a className="nav-link" href="https://buttondown.email/mateinstyle" target="_blank" rel="noreferrer">Trap of the Week Newsletter</a></li>
          </ul>
        </div>
        <div>
          <div className="text-neutral-300 font-semibold mb-2">Legal</div>
          <ul className="space-y-1">
            <li><a className="nav-link" href="/privacy">Privacy Policy</a></li>
            <li><a className="nav-link" href="/terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <div className="container-mis py-4 flex items-center justify-between">
        <a className="btn btn-primary" href="https://buttondown.email/mateinstyle" target="_blank" rel="noreferrer">Subscribe — Trap of the Week</a>
        <div className="text-xs text-neutral-500">© {new Date().getFullYear()} MateInStyle. All rights reserved.</div>
      </div>
    </footer>
  )
}
