export function Header() {
  return (
    <header className="space-y-2">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-lg font-semibold text-white shadow-lg shadow-blue-500/40">
          WP
        </span>
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900">
            Mobile Workout Planner
          </h1>
          <p className="text-sm text-zinc-500">
            Plan your weekly training, track focus, and stay consistent.
          </p>
        </div>
      </div>
    </header>
  );
}
