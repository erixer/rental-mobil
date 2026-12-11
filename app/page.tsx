import CarCard from "@/components/CarCard";
import { cars } from "@/lib/data/cars";

export default function Home() {
  const availableCount = cars.filter((car) => car.status === "available").length;

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Rental mobil Tangerang
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Sewa mobil gampang, harga jelas, tanpa ribet.
          </h1>
          <p className="mt-4 max-w-xl text-slate-300">
            Pilih lepas kunci atau dengan driver. {availableCount} mobil siap
            disewa hari ini — semua terawat dan bersih.
          </p>

          {/* Pencarian tanggal — kerangka, belum ada logika filter */}
          <form className="mt-8 grid max-w-2xl gap-3 rounded-2xl bg-white p-4 text-slate-900 sm:grid-cols-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">
                Tanggal mulai
              </span>
              <input
                type="date"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-slate-500">
                Tanggal selesai
              </span>
              <input
                type="date"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
            <button
              type="submit"
              className="self-end rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              Cari mobil
            </button>
          </form>
          <p className="mt-3 text-xs text-slate-400">
            TODO untuk Ahmad: sambungkan form ini ke filter katalog di bawah
            (state tanggal + filter status).
          </p>
        </div>
      </section>

      {/* Katalog */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Armada kami</h2>
            <p className="mt-1 text-sm text-slate-500">
              Harga per hari. Klik kartu untuk detail, foto, dan pilihan lepas
              kunci / dengan driver.
            </p>
          </div>
          <span className="hidden rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 sm:block">
            {availableCount} tersedia
          </span>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </section>
    </div>
  );
}
