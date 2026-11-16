function AuthInput({ id, label, icon: Icon, type = 'text', value, onChange, autoComplete, placeholder, required = true, rightSlot, maxLength }) {
  return (
    <label className="block space-y-2" htmlFor={id}>
      <span className="flex items-center justify-between text-sm font-medium text-slate-100">{label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={17} aria-hidden="true" />
        <input
          id={id}
          className="w-full rounded-xl border border-white/15 bg-slate-950/30 py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 hover:border-white/25 focus:border-cyan-300/60 focus:ring-2 focus:ring-cyan-300/15"
          type={type}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
        />
        {rightSlot}
      </span>
    </label>
  )
}

export default AuthInput