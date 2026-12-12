const styles = {
  primary: 'bg-indigo-50 text-primary',
  success: 'bg-green-50 text-success',
  danger: 'bg-red-50 text-danger',
  neutral: 'bg-slate-100 text-muted-text',
  warning: 'bg-amber-50 text-amber-700',
}

function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[tone]} ${className}`}>
      {children}
    </span>
  )
}

export default Badge
