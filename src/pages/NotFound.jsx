import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="glass rounded-2xl border border-white/15 p-10 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">404</p>
        <h1 className="font-display mt-2 text-4xl font-semibold text-white">Page Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  )
}

export default NotFound
