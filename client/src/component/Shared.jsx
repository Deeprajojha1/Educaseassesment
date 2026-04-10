export function ScreenFrame({ children, className = '' }) {
  return (
    <div className={`min-h-screen bg-[#f5f7fb] text-slate-900 ${className}`}>
      {children}
    </div>
  )
}

export function SectionTitle({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-violet-600/90">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.04em] text-slate-950 sm:text-[2.35rem]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-md text-[1.02rem] leading-7 text-slate-500">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function Field({ label, required, children, hint }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-violet-600">
        {label}
        {required ? '*' : ''}
      </span>
      {children}
      {hint ? <span className="mt-2 block text-xs text-slate-400">{hint}</span> : null}
    </label>
  )
}

export function TextInput(props) {
  return (
    <input
      {...props}
      className={`h-14 w-full rounded-xl border border-slate-200 bg-white px-4 text-[0.98rem] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 ${props.className ?? ''}`}
    />
  )
}

export function PrimaryButton({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`inline-flex h-14 cursor-pointer items-center justify-center rounded-xl bg-[#6f34ff] px-5 font-semibold text-white shadow-[0_16px_28px_rgba(111,52,255,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#632af0] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none ${className}`}
    >
      {children}
    </button>
  )
}

export function SecondaryButton({ children, className = '', ...props }) {
  return (
    <button
      {...props}
      className={`inline-flex h-14 cursor-pointer items-center justify-center rounded-xl border border-violet-200 bg-violet-100 px-5 font-semibold text-violet-700 transition hover:bg-violet-200 ${className}`}
    >
      {children}
    </button>
  )
}