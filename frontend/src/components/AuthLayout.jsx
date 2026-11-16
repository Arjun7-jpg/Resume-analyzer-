import { Link } from 'react-router-dom'
import { FiCommand } from 'react-icons/fi'
import AuthBackground from './AuthBackground.jsx'

function AuthLayout({ children }) {
  return (
    <div className="auth-scene relative isolate min-h-screen overflow-hidden px-4 py-8 text-white sm:px-6">
      <AuthBackground />
      <main className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-[480px] flex-col justify-center">
        <Link className="mb-7 inline-flex w-fit items-center gap-3 text-white no-underline" to="/">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-cyan-100 shadow-lg shadow-black/10"><FiCommand size={19} /></span>
          <span className="font-display text-xl font-bold tracking-wide">folio</span>
        </Link>
        {children}
        <p className="mt-6 text-center text-xs text-slate-400">Private by design. Your next step, on your terms.</p>
      </main>
    </div>
  )
}

export default AuthLayout