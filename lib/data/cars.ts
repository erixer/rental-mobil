// Data dummy lokal — belum ada database.
// Nanti diganti Supabase setelah RLS di project rentcar lama diperbaiki.

export type CarStatus = "available" | "rented" | "maintenance";

export interface Car {
  id: string;
  name: string;
  brand: string;
  year: number;
  plate: string;
  type: string; // MPV, SUV, Hatchback, Van
  transmission: "Manual" | "Matic";
  fuel: "Bensin" | "Solar";
  seats: number;
  mileage_km: number;
  price_per_day: number;
  with_driver_price: number; // harga/hari kalau pakai driver
  photos: string[];
  status: CarStatus;
  description: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  license_no: string;
  status: "active" | "inactive";
}

export interface Rental {
  id: string;
  car_id: string;
  driver_id: string | null;
  customer_name: string;
  customer_phone: string;
  start_date: string;
  end_date: string;
  rental_type: "self_drive" | "with_driver";
  total_price: number;
  status: "active" | "completed" | "cancelled";
}

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const cars: Car[] = [
  {
    id: "avanza",
    name: "Toyota Avanza",
    brand: "Toyota",
    year: 2022,
    plate: "B 1234 ABC",
    type: "MPV",
    transmission: "Matic",
    fuel: "Bensin",
    seats: 7,
    mileage_km: 45200,
    price_per_day: 350000,
    with_driver_price: 500000,
    photos: [
      img("photo-1549317661-bd32c8ce0db2"),
      img("photo-1552519507-da3b142c6e3d"),
      img("photo-1502877338535-766e1452684a"),
    ],
    status: "available",
    description:
      "MPV keluarga paling laris. Irit, kabin lega 7 kursi, cocok untuk perjalanan dalam kota maupun luar kota.",
  },
  {
    id: "innova",
    name: "Toyota Kijang Innova",
    brand: "Toyota",
    year: 2021,
    plate: "B 2345 BCD",
    type: "MPV",
    transmission: "Matic",
    fuel: "Solar",
    seats: 7,
    mileage_km: 68300,
    price_per_day: 550000,
    with_driver_price: 750000,
    photos: [
      img("photo-1552519507-da3b142c6e3d"),
      img("photo-1549317661-bd32c8ce0db2"),
      img("photo-1568605117036-5fe5e7bab0b7"),
    ],
    status: "rented",
    description:
      "MPV premium dengan kabin nyaman dan suspensi empuk. Pilihan utama untuk perjalanan jauh bersama keluarga.",
  },
  {
    id: "brio",
    name: "Honda Brio",
    brand: "Honda",
    year: 2023,
    plate: "B 3456 CDE",
    type: "Hatchback",
    transmission: "Matic",
    fuel: "Bensin",
    seats: 5,
    mileage_km: 18400,
    price_per_day: 250000,
    with_driver_price: 400000,
    photos: [
      img("photo-1502877338535-766e1452684a"),
      img("photo-1494976388531-d1058494cdd8"),
      img("photo-1583121274602-3e2820c69888"),
    ],
    status: "available",
    description:
      "City car lincah dan sangat irit. Pas untuk harian di kota, parkir gampang, konsumsi BBM hemat.",
  },
  {
    id: "hiace",
    name: "Toyota Hiace Premio",
    brand: "Toyota",
    year: 2020,
    plate: "B 4567 DEF",
    type: "Van",
    transmission: "Manual",
    fuel: "Solar",
    seats: 15,
    mileage_km: 91200,
    price_per_day: 900000,
    with_driver_price: 1200000,
    photos: [
      img("photo-1568605117036-5fe5e7bab0b7"),
      img("photo-1533473359331-0135ef1b58bf"),
      img("photo-1549317661-bd32c8ce0db2"),
    ],
    status: "available",
    description:
      "Van 15 kursi untuk rombongan, wisata, atau antar jemput. Bagasi luas, AC dingin sampai baris belakang.",
  },
  {
    id: "fortuner",
    name: "Toyota Fortuner",
    brand: "Toyota",
    year: 2022,
    plate: "B 5678 EFG",
    type: "SUV",
    transmission: "Matic",
    fuel: "Solar",
    seats: 7,
    mileage_km: 39100,
    price_per_day: 750000,
    with_driver_price: 1000000,
    photos: [
      img("photo-1533473359331-0135ef1b58bf"),
      img("photo-1555215695-3004980ad54e"),
      img("photo-1580273916550-e323be2ae537"),
    ],
    status: "maintenance",
    description:
      "SUV gagah untuk segala medan. Ground clearance tinggi, fitur lengkap, nyaman untuk jarak jauh.",
  },
  {
    id: "agya",
    name: "Toyota Agya",
    brand: "Toyota",
    year: 2023,
    plate: "B 6789 FGH",
    type: "Hatchback",
    transmission: "Matic",
    fuel: "Bensin",
    seats: 5,
    mileage_km: 12600,
    price_per_day: 225000,
    with_driver_price: 375000,
    photos: [
      img("photo-1494976388531-d1058494cdd8"),
      img("photo-1583121274602-3e2820c69888"),
      img("photo-1502877338535-766e1452684a"),
    ],
    status: "available",
    description:
      "Hatchback ekonomis, paling murah di katalog. Cocok untuk pemakaian harian dan perjalanan singkat.",
  },
];

export const drivers: Driver[] = [
  { id: "drv-1", name: "Budi Santoso", phone: "0812-3456-7890", license_no: "SIM A 1234567890", status: "active" },
  { id: "drv-2", name: "Agus Wijaya", phone: "0813-9876-5432", license_no: "SIM A 0987654321", status: "active" },
  { id: "drv-3", name: "Slamet Riyadi", phone: "0857-1122-3344", license_no: "SIM A 1122334455", status: "inactive" },
];

export const rentals: Rental[] = [
  {
    id: "rnt-1",
    car_id: "innova",
    driver_id: "drv-1",
    customer_name: "Rina Marlina",
    customer_phone: "0812-0000-1111",
    start_date: "2026-12-10",
    end_date: "2026-12-13",
    rental_type: "with_driver",
    total_price: 2250000,
    status: "active",
  },
  {
    id: "rnt-2",
    car_id: "avanza",
    driver_id: null,
    customer_name: "Dedi Kurniawan",
    customer_phone: "0813-2222-3333",
    start_date: "2026-12-05",
    end_date: "2026-12-07",
    rental_type: "self_drive",
    total_price: 700000,
    status: "completed",
  },
  {
    id: "rnt-3",
    car_id: "brio",
    driver_id: null,
    customer_name: "Sari Puspita",
    customer_phone: "0857-4444-5555",
    start_date: "2026-12-12",
    end_date: "2026-12-14",
    rental_type: "self_drive",
    total_price: 500000,
    status: "active",
  },
];

export function getCar(id: string): Car | undefined {
  return cars.find((car) => car.id === id);
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export const statusLabel: Record<CarStatus, string> = {
  available: "Tersedia",
  rented: "Sedang Dirental",
  maintenance: "Perawatan",
};
