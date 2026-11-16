import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  FiChevronLeft,
  FiCommand,
  FiCompass,
  FiFileText,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiSettings,
  FiTarget,
  FiUser,
  FiX,
} from 'react-icons/fi'
import { useAuth } from '../context/useAuth.js'

const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: FiGrid },
  { label: 'Career Path Analyzer', to: '/career-path', icon: FiCompass },
  { label: 'JD Match', to: '/analyze', icon: FiTarget },
  { label: 'My Resumes', to: '/resumes', icon: FiFileText },
  { label: 'Profile', to: '/profile', icon: FiUser },
  { label: 'Settings', to: '/settings', icon: FiSettings },
]

function Layout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const initials = user?.name?.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'U'

  function signOut() {
    logout()
    toast.success('You have signed out.')
    navigate('/login', { replace: true })
  }

  return (
    <div className="auth-scene flex min-h-screen text-white">
      {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/10 bg-slate-950/30 px-3 py-5 shadow-2xl shadow-black/20 backdrop-blur-2xl transition-transform duration-300 lg:relative lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} ${collapsed ? 'lg:w-20' : 'lg:w-64'}`}>
        <div className={`mb-10 flex items-center ${collapsed ? 'lg:justify-center' : 'justify-between'} px-2`}>
          <Link className="flex items-center gap-3 text-white no-underline" to="/dashboard" onClick={() => setMobileOpen(false)}>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/10 text-cyan-100"><FiCommand size={19} /></span>
            {!collapsed && <span className="font-display text-xl font-bold tracking-wide lg:block">folio</span>}
          </Link>
          <button className="hidden h-8 w-8 place-items-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white lg:grid" type="button" title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} onClick={() => setCollapsed(!collapsed)}>
            <FiChevronLeft className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
          <button className="grid h-8 w-8 place-items-center rounded-lg text-slate-300 hover:bg-white/10 lg:hidden" type="button" aria-label="Close navigation" onClick={() => setMobileOpen(false)}><FiX /></button>
        </div>

        <p className={`mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 ${collapsed ? 'lg:hidden' : ''}`}>Workspace</p>
        <nav className="space-y-1.5" aria-label="Dashboard navigation">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              title={collapsed ? label : undefined}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `group flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition duration-200 ${collapsed ? 'lg:justify-center lg:px-0' : ''} ${isActive ? 'bg-gradient-to-r from-blue-500/25 to-violet-500/20 text-white shadow-[0_0_24px_rgba(80,100,255,0.12)] ring-1 ring-white/10' : 'text-slate-300 hover:bg-white/[0.07] hover:text-white'}`}
            >
              <Icon className="shrink-0 text-[17px]" />
              <span className={collapsed ? 'lg:hidden' : ''}>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={`mt-auto border-t border-white/10 pt-4 ${collapsed ? 'lg:flex lg:justify-center' : ''}`}>
          <div className={`flex items-center gap-3 rounded-xl px-2 py-2 ${collapsed ? 'lg:justify-center' : ''}`}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-300 to-violet-400 text-xs font-bold text-slate-950">{initials}</span>
            {!collapsed && <div className="min-w-0 flex-1 lg:block"><p className="truncate text-xs font-semibold text-white">{user?.name || 'Your account'}</p><p className="truncate text-[11px] text-slate-400">{user?.email}</p></div>}
            {!collapsed && <button className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white lg:block" type="button" title="Sign out" aria-label="Sign out" onClick={signOut}><FiLogOut /></button>}
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-white/10 bg-slate-950/15 px-4 backdrop-blur-xl sm:px-7">
          <div className="flex items-center gap-3">
            <button className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-slate-200 lg:hidden" type="button" aria-label="Open navigation" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><FiMenu /></button>
            <span className="text-xs text-slate-400">Workspace <span className="px-1 text-slate-600">/</span> <span className="text-slate-200">{navigation.find((item) => item.to === location.pathname)?.label || 'Resume details'}</span></span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-300 sm:block">{user?.name}</span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10 text-xs font-semibold text-cyan-100 sm:hidden">{initials}</span>
            <button className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition hover:bg-white/10 hover:text-white" type="button" onClick={signOut}><FiLogOut /><span className="hidden sm:inline">Sign out</span></button>
          </div>
        </header>
        <main className="w-full flex-1 px-4 py-6 sm:px-7 sm:py-8 xl:px-10">
          <div className="mx-auto w-full max-w-[1440px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={location.pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: 0.2, ease: 'easeOut' }}>
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
