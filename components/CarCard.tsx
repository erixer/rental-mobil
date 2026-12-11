import Image from "next/image";
import Link from "next/link";
import { formatRupiah, statusLabel, type Car } from "@/lib/data/cars";

const statusStyle: Record<Car["status"], string> = {
  available: "bg-emerald-100 text-emerald-700",
  rented: "bg-amber-100 text-amber-700",
  maintenance: "bg-slate-200 text-slate-600",
};

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link
      href={`/cars/${car.id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={car.photos[0]}
          alt={car.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[car.status]}`}
        >
          {statusLabel[car.status]}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-900">{car.name}</h3>
          <span className="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            {car.type}
          </span>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {car.year} &middot; {car.transmission} &middot; {car.seats} kursi &middot;{" "}
          {car.mileage_km.toLocaleString("id-ID")} km
        </p>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-lg font-bold text-emerald-700">
              {formatRupiah(car.price_per_day)}
              <span className="text-xs font-normal text-slate-500"> /hari</span>
            </p>
            <p className="text-xs text-slate-500">
              +driver {formatRupiah(car.with_driver_price)}/hari
            </p>
          </div>
          <span className="text-sm font-semibold text-emerald-600 group-hover:underline">
            Lihat detail
          </span>
        </div>
      </div>
    </Link>
  );
}
