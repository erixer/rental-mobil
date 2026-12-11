"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatRupiah, statusLabel, type Car } from "@/lib/data/cars";

const statusStyle: Record<Car["status"], string> = {
  available: "bg-emerald-100 text-emerald-700",
  rented: "bg-amber-100 text-amber-700",
  maintenance: "bg-slate-200 text-slate-600",
};

export default function CarDetail({ car }: { car: Car }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [rentalType, setRentalType] = useState<"self_drive" | "with_driver">(
    "self_drive",
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const pricePerDay =
    rentalType === "self_drive" ? car.price_per_day : car.with_driver_price;

  // Hitung jumlah hari dari tanggal (kerangka sederhana, tanpa validasi lanjut)
  const days =
    startDate && endDate
      ? Math.max(
          0,
          Math.ceil(
            (new Date(endDate).getTime() - new Date(startDate).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/" className="text-sm font-medium text-emerald-700 hover:underline">
        &larr; Kembali ke katalog
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-2">
        {/* Galeri foto */}
        <div>
          <div className="relative h-72 w-full overflow-hidden rounded-2xl sm:h-96">
            <Image
              src={car.photos[photoIndex]}
              alt={car.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <span
              className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[car.status]}`}
            >
              {statusLabel[car.status]}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {car.photos.map((photo, index) => (
              <button
                key={photo}
                onClick={() => setPhotoIndex(index)}
                className={`relative h-20 overflow-hidden rounded-xl border-2 ${
                  index === photoIndex
                    ? "border-emerald-600"
                    : "border-transparent"
                }`}
              >
                <Image
                  src={photo}
                  alt={`${car.name} foto ${index + 1}`}
                  fill
                  sizes="33vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Detail + sewa */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{car.name}</h1>
          <p className="mt-1 text-slate-500">
            {car.brand} &middot; {car.year} &middot; {car.plate}
          </p>
          <p className="mt-4 text-slate-700">{car.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            {[
              ["Tipe", car.type],
              ["Transmisi", car.transmission],
              ["Bahan bakar", car.fuel],
              ["Kursi", `${car.seats} kursi`],
              ["Jarak tempuh", `${car.mileage_km.toLocaleString("id-ID")} km`],
              ["Tahun", String(car.year)],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <p className="text-xs text-slate-500">{label}</p>
                <p className="mt-0.5 font-semibold">{value}</p>
              </div>
            ))}
          </div>

          {/* Pilihan lepas kunci / dengan driver */}
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">Cara sewa</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button
                onClick={() => setRentalType("self_drive")}
                className={`rounded-xl border-2 p-3 text-left ${
                  rentalType === "self_drive"
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-slate-200"
                }`}
              >
                <p className="font-semibold">Lepas kunci</p>
                <p className="text-sm text-slate-600">
                  {formatRupiah(car.price_per_day)}/hari
                </p>
              </button>
              <button
                onClick={() => setRentalType("with_driver")}
                className={`rounded-xl border-2 p-3 text-left ${
                  rentalType === "with_driver"
                    ? "border-emerald-600 bg-emerald-50"
                    : "border-slate-200"
                }`}
              >
                <p className="font-semibold">Dengan driver</p>
                <p className="text-sm text-slate-600">
                  {formatRupiah(car.with_driver_price)}/hari
                </p>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-500">
                  Tanggal mulai
                </span>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-500">
                  Tanggal selesai
                </span>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
            </div>

            <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-500">
                  {days > 0
                    ? `${days} hari x ${formatRupiah(pricePerDay)}`
                    : "Pilih tanggal untuk melihat total"}
                </p>
                <p className="text-xl font-bold text-emerald-700">
                  {days > 0 ? formatRupiah(days * pricePerDay) : formatRupiah(pricePerDay)}
                  <span className="text-xs font-normal text-slate-500">
                    {days > 0 ? " total" : " /hari"}
                  </span>
                </p>
              </div>
              <button
                disabled={car.status !== "available"}
                className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {car.status === "available" ? "Sewa sekarang" : "Tidak tersedia"}
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              TODO untuk Ahmad: tombol sewa ini nanti membuka form data penyewa
              dan menyimpan rental (belum ada backend — data masih dummy lokal).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
