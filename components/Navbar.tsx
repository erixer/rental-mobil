import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
          Rental<span className="text-emerald-600">Mobil</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium text-slate-600">
          <Link href="/" className="rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-slate-900">
            Beranda
          </Link>
          <Link
            href="/dashboard"
            className="rounded-lg bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-700"
          >
            Dashboard
          </Link>
        </nav>
      </div>
    </header>
  );
}
