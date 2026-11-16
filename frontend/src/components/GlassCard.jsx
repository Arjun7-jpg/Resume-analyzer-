function GlassCard({ children, className = '' }) {
  return (
    <section className={`w-full rounded-[20px] border border-white/[0.15] bg-white/[0.08] p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-[16px] transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10 focus-within:border-sky-300/40 sm:p-8 ${className}`}>
      {children}
    </section>
  )
}

export default GlassCard