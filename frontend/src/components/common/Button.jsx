import { LoaderCircle } from 'lucide-react'

const variants = {
  primary: 'bg-primary text-white shadow-sm hover:bg-[#554CF0] disabled:bg-[#A5A1FB]',
  secondary: 'border border-border bg-white text-main-text hover:border-primary hover:text-primary',
  danger: 'bg-danger text-white hover:bg-[#DC2626] disabled:bg-[#FCA5A5]',
  ghost: 'text-muted-text hover:bg-slate-100 hover:text-main-text',
}

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
}

function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  disabled,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold disabled:cursor-not-allowed ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  )
}

export default Button
