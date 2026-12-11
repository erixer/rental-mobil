import Link from "next/link";
import StatCard from "@/components/StatCard";
import { cars, drivers, formatRupiah, rentals, statusLabel } from "@/lib/data/cars";

const navItems = [
  { href: "/dashboard/cars", label: "Manajemen Mobil", desc: "Tambah, ubah, hapus mobil dan foto" },
  { href: "/dashboard/rentals", label: "Manajemen Rental", desc: "Rental aktif, selesai, dan batal" },
  { href: "/dashboard/drivers", label: "Manajemen Driver", desc: "Driver aktif dan penugasan" },
  { href: "/dashboard/reports", label: "Laporan", desc: "Pendapatan dan mobil terlaris" },
];

export default function DashboardPage() {
  const available = cars.filter((c) => c.status === "available").length;
  const rented = cars.filter((c) => c.status === "rented").length;
  const revenue = rentals
    .filter((r) => r.status === "completed")
    .reduce((sum, r) => sum + r.total_price, 0);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-1 text-sm text-slate-500">
        Ringkasan armada, rental, dan pendapatan.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total mobil" value={String(cars.length)} hint="Semua unit terdaftar" />
        <StatCard label="Tersedia" value={String(available)} hint="Siap disewa hari ini" />
        <StatCard label="Sedang dirental" value={String(rented)} hint="Rental aktif berjalan" />
        <StatCard
          label="Pendapatan (selesai)"
          value={formatRupiah(revenue)}
          hint="Dari rental berstatus selesai"
        />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <p className="font-semibold text-slate-900">{item.label}</p>
            <p className="mt-1 text-sm text-slate-500">{item.desc}</p>
            <p className="mt-3 text-sm font-semibold text-emerald-600">Buka &rarr;</p>
          </Link>
        ))}
      </div>

      <h2 className="mt-10 text-lg font-bold">Status armada</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Mobil</th>
              <th className="px-4 py-3">Plat</th>
              <th className="px-4 py-3">Harga/hari</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => (
              <tr key={car.id} className="border-b border-slate-100 last:border-0">
                <td className="px-4 py-3 font-medium">{car.name}</td>
                <td className="px-4 py-3 text-slate-500">{car.plate}</td>
                <td className="px-4 py-3">{formatRupiah(car.price_per_day)}</td>
                <td className="px-4 py-3">{statusLabel[car.status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Driver aktif: {drivers.filter((d) => d.status === "active").length} dari{" "}
        {drivers.length}. Rental aktif:{" "}
        {rentals.filter((r) => r.status === "active").length}.
      </p>
    </div>
  );
}
