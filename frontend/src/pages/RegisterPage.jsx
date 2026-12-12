
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Ticket } from 'lucide-react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import { isValidEmail } from '../utils/validators'
import { useAuth } from '../hooks/useAuth'

function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (form.name.trim().length < 2) {
      nextErrors.name = 'Enter your full name.'
    }

    if (!isValidEmail(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    setServerError('')

    if (Object.keys(nextErrors).length) return

    setLoading(true)

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      })

      navigate('/', { replace: true })
    } catch (requestError) {
      console.error('Registration error:', requestError)

      setServerError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Unable to create account.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-page--register grid bg-white lg:grid-cols-2">
      <main className="auth-form-panel auth-form-panel--register flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
              <Ticket className="h-5 w-5" />
            </span>
            <span className="text-xl font-bold text-main-text">Evently</span>
          </Link>

          <h1 className="mt-6 text-3xl font-bold text-main-text lg:mt-0">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-muted-text">
            Discover and book experiences in minutes.
          </p>

          <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
            {serverError && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-danger">
                {serverError}
              </p>
            )}

            <Input
              label="Full name"
              name="name"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              error={errors.name}
              placeholder="Aarav Shah"
              autoComplete="name"
            />

            <Input
              label="Email address"
              name="email"
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />

            {[
              { field: 'password', label: 'Password', placeholder: 'At least 6 characters' },
              { field: 'confirmPassword', label: 'Confirm password', placeholder: 'Repeat your password' },
            ].map((item) => (
              <div key={item.field}>
                <label
                  htmlFor={item.field}
                  className="mb-2 block text-sm font-semibold text-main-text"
                >
                  {item.label}
                </label>

                <div className="relative">
                  <input
                    id={item.field}
                    name={item.field}
                    type={showPassword ? 'text' : 'password'}
                    value={form[item.field]}
                    onChange={(event) => setForm({
                      ...form,
                      [item.field]: event.target.value,
                    })}
                    className={`h-11 w-full rounded-xl border bg-white px-3.5 pr-11 text-sm ${
                      errors[item.field] ? 'border-danger' : 'border-border'
                    } focus:border-primary focus:outline-none`}
                    placeholder={item.placeholder}
                    autoComplete={item.field === 'password' ? 'new-password' : 'off'}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-muted-text"
                    aria-label={showPassword ? 'Hide passwords' : 'Show passwords'}
                  >
                    {showPassword
                      ? <EyeOff className="h-4 w-4" />
                      : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {errors[item.field] && (
                  <p className="mt-1.5 text-sm text-danger">
                    {errors[item.field]}
                  </p>
                )}
              </div>
            ))}

            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-text">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-primary">
              Log in
            </Link>
          </p>
        </div>
      </main>

      <div className="auth-brand-panel hidden bg-slate-900 p-10 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold text-white">Evently</span>
        </Link>

        <div>
          <p className="max-w-md text-4xl font-bold leading-tight text-white">
            Make every weekend count.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Join Evently to keep every booking, experience, and memory in one place.
          </p>
        </div>

        <p className="text-xs text-slate-400">
          Modern events, effortless booking.
        </p>
      </div>
    </div>
  )
}

export default RegisterPage
