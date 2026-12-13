function DemoAccess({ onSelectAccount }) {
  return (
    <div className="mt-6 rounded-2xl border border-border bg-slate-50 p-4">
      <div className="mb-4">
        <h2 className="text-sm font-bold text-main-text">
          Explore Demo Accounts
        </h2>
        <p className="mt-1 text-xs text-muted-text">
          Try Evently using a preconfigured demo account.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSelectAccount('customer')}
          className="rounded-xl border border-border bg-white p-3 text-left transition hover:border-primary hover:bg-primary/5"
        >
          <span className="block text-sm font-bold text-main-text">
            Demo Customer
          </span>
          <span className="mt-1 block text-xs text-muted-text">
            Explore and book events
          </span>
          <span className="mt-3 block text-xs font-bold text-primary">
            Autofill credentials →
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelectAccount('admin')}
          className="rounded-xl border border-border bg-white p-3 text-left transition hover:border-primary hover:bg-primary/5"
        >
          <span className="block text-sm font-bold text-main-text">
            Demo Admin
          </span>
          <span className="mt-1 block text-xs text-muted-text">
            Manage the platform
          </span>
          <span className="mt-3 block text-xs font-bold text-primary">
            Autofill credentials →
          </span>
        </button>
      </div>

      <p className="mt-3 text-center text-xs text-muted-text">
        Select an account, then click Log in.
      </p>
    </div>
  )
}

export default DemoAccess
