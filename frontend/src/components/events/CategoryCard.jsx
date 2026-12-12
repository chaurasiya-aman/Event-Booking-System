import { Palette, BriefcaseBusiness, Drama, GraduationCap, HeartPulse, Laptop, Music2, Utensils } from 'lucide-react'

const icons = {
  Music: Music2,
  Technology: Laptop,
  Business: BriefcaseBusiness,
  Sports: HeartPulse,
  'Art & Culture': Palette,
  Education: GraduationCap,
  Entertainment: Drama,
  'Food & Lifestyle': Utensils,
}

function CategoryCard({ name, active, onClick, count }) {
  const Icon = icons[name] || Palette
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-w-0 cursor-pointer rounded-2xl border p-4 text-left ${
        active ? 'border-primary bg-indigo-50' : 'border-border bg-white hover:border-primary/50'
      }`}
    >
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${active ? 'bg-primary text-white' : 'bg-slate-100 text-primary'}`}>
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 truncate text-sm font-bold text-main-text">{name}</p>
      {typeof count === 'number' && <p className="mt-1 text-xs text-muted-text">{count} events</p>}
    </button>
  )
}

export default CategoryCard
