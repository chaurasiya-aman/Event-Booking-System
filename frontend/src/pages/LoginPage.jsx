
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Ticket } from 'lucide-react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import { isValidEmail } from '../utils/validators'
import { useAuth } from '../hooks/useAuth'

function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = {}

    if (!isValidEmail(form.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    setErrors(nextErrors)
    setServerError('')

    if (Object.keys(nextErrors).length) return

    setLoading(true)

    try {
      const nextUser = await login({
        email: form.email.trim(),
        password: form.password,
      })

      navigate(
        nextUser.role === 'admin'
          ? '/admin'
          : (location.state?.from || '/'),
        { replace: true }
      )
    } catch (requestError) {
      console.error('Login error:', requestError)

      setServerError(
        requestError.response?.data?.message ||
        requestError.message ||
        'Unable to log in.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page auth-page--login grid bg-white lg:grid-cols-2">
      <div className="auth-brand-panel hidden bg-slate-900 p-10 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="flex items-center gap-2.5 text-white">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Ticket className="h-5 w-5" />
          </span>
          <span className="text-xl font-bold text-white">Evently</span>
        </Link>
        <div>
          <p className="max-w-md text-4xl font-bold leading-tight text-white">
            Your next unforgettable experience is waiting.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">
            Sign in to manage your bookings and discover events selected for you.
          </p>
        </div>
      </div>

      <main className="auth-form-panel auth-form-panel--login flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white">
                <Ticket className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold text-main-text">Evently</span>
            </Link>
          </div>

          <h1 className="text-3xl font-bold text-main-text">Welcome back</h1>
          <p className="mt-2 text-sm text-muted-text">
            Log in to continue to Evently.
          </p>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
            {serverError && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-danger">
                {serverError}
              </p>
            )}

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

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-main-text">
                Password
              </label>

              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  className={`h-11 w-full rounded-xl border bg-white px-3.5 pr-11 text-sm ${
                    errors.password ? 'border-danger' : 'border-border'
                  } focus:border-primary focus:outline-none`}
                  placeholder="At least 6 characters"
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-muted-text"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword
                    ? <EyeOff className="h-4 w-4" />
                    : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {errors.password && (
                <p className="mt-1.5 text-sm text-danger">{errors.password}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-text">
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(event) => setForm({ ...form, remember: event.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              Remember me
            </label>

            <Button type="submit" size="lg" className="w-full" loading={loading}>
              Log in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-text">
            New to Evently?{' '}
            <Link to="/register" className="font-bold text-primary">
              Create an account
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}

export default LoginPage
