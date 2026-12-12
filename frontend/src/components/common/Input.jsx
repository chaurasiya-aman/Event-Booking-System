function Input({ label, error, hint, id, className = '', ...props }) {
  const inputId = id || props.name

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="mb-2 block text-sm font-semibold text-main-text">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-main-text placeholder:text-slate-400 ${
          error ? 'border-danger' : 'border-border'
        } focus:border-primary focus:outline-none`}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
      {!error && hint && (
        <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-muted-text">
          {hint}
        </p>
      )}
    </div>
  )
}

export default Input
