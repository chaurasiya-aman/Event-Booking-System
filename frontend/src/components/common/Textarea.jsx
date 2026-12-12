function Textarea({ label, error, id, className = '', ...props }) {
  const textareaId = id || props.name
  return (
    <div className={className}>
      {label && (
        <label htmlFor={textareaId} className="mb-2 block text-sm font-semibold text-main-text">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        aria-invalid={Boolean(error)}
        className={`min-h-28 w-full resize-y rounded-xl border bg-white px-3.5 py-3 text-sm text-main-text placeholder:text-slate-400 ${
          error ? 'border-danger' : 'border-border'
        } focus:border-primary focus:outline-none`}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-danger">{error}</p>}
    </div>
  )
}

export default Textarea
