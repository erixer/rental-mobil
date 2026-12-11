import { notFound } from "next/navigation";
import { cars, getCar } from "@/lib/data/cars";
import CarDetail from "./CarDetail";

export function generateStaticParams() {
  return cars.map((car) => ({ id: car.id }));
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = getCar(id);
  if (!car) notFound();
  return <CarDetail car={car} />;
}
