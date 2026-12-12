function Select({ label, error, id, options = [], className = '', placeholder, ...props }) {
  const selectId = id || props.name

  return (
    <div className={className}>
      {label && (
        <label htmlFor={selectId} className="mb-2 block text-sm font-semibold text-main-text">
          {label}
        </label>
      )}
      <select
        id={selectId}
        aria-invalid={Boolean(error)}
        className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-main-text ${
          error ? 'border-danger' : 'border-border'
        } focus:border-primary focus:outline-none`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1.5 text-sm text-danger">{error}</p>
      )}
    </div>
  )
}

export default Select
