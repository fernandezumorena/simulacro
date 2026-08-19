"use client";

import { useMemo, useState } from "react";
import { Hotel, Utensils, Camera, MapPin, X, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type Categoria = "Alojamiento" | "Comida" | "Atracción" | "Otro";

type Lugar = {
  id: string;
  nombre: string;
  categoria: Categoria;
};

const categorias: { value: Categoria; icon: typeof MapPin }[] = [
  { value: "Alojamiento", icon: Hotel },
  { value: "Comida", icon: Utensils },
  { value: "Atracción", icon: Camera },
  { value: "Otro", icon: MapPin },
];

const iconPorCategoria: Record<Categoria, typeof MapPin> = {
  Alojamiento: Hotel,
  Comida: Utensils,
  Atracción: Camera,
  Otro: MapPin,
};

const lugaresIniciales: Lugar[] = [
  { id: "ej-1", nombre: "Hotel ejemplo", categoria: "Alojamiento" },
  { id: "ej-2", nombre: "Restaurante ejemplo", categoria: "Comida" },
];

export default function LugaresPage() {
  const [lugares, setLugares] = useState<Lugar[]>(lugaresIniciales);
  const [seleccionado, setSeleccionado] = useState<string | null>(
    lugaresIniciales[0]?.id ?? null
  );
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState<Categoria>("Atracción");

  const lugarActivo = useMemo(
    () => lugares.find((l) => l.id === seleccionado) ?? null,
    [lugares, seleccionado]
  );

  const mapSrc = lugarActivo
    ? `https://www.google.com/maps?q=${encodeURIComponent(
        lugarActivo.nombre
      )}&output=embed`
    : "https://www.google.com/maps?q=Buenos+Aires,+Argentina&output=embed";

  function agregarLugar(e: React.FormEvent) {
    e.preventDefault();
    if (!nombre.trim()) return;
    const nuevo: Lugar = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      categoria,
    };
    setLugares((prev) => [...prev, nuevo]);
    setSeleccionado(nuevo.id);
    setNombre("");
  }

  function borrarLugar(id: string) {
    setLugares((prev) => prev.filter((l) => l.id !== id));
    if (seleccionado === id) {
      setSeleccionado(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Lugares
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Agregá los lugares que quieren visitar. Hacé clic en uno de la lista
        para verlo en el mapa.
      </p>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div>
          <form
            onSubmit={agregarLugar}
            className="mb-4 flex flex-col gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre del lugar"
              className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
            />
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value as Categoria)}
              className="rounded-lg border border-zinc-300 bg-transparent px-3 py-2 text-sm outline-none focus:border-zinc-500 dark:border-zinc-700"
            >
              {categorias.map(({ value }) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
            >
              <Plus className="h-4 w-4" />
              Agregar lugar
            </button>
          </form>

          <div className="flex flex-col gap-2">
            {lugares.length === 0 && (
              <p className="rounded-xl border border-dashed border-zinc-300 p-4 text-center text-sm text-zinc-400 dark:border-zinc-700">
                Todavía no agregaste ningún lugar.
              </p>
            )}
            {lugares.map((lugar) => {
              const Icon = iconPorCategoria[lugar.categoria];
              const activo = lugar.id === seleccionado;
              return (
                <div
                  key={lugar.id}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border p-3 transition-colors",
                    activo
                      ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900"
                      : "border-zinc-200 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
                  )}
                >
                  <button
                    onClick={() => setSeleccionado(lugar.id)}
                    className="flex flex-1 items-center gap-2 text-left"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-zinc-500" />
                    <div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                        {lugar.nombre}
                      </p>
                      <p className="text-xs text-zinc-500">
                        {lugar.categoria}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => borrarLugar(lugar.id)}
                    aria-label={`Borrar ${lugar.nombre}`}
                    className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          <iframe
            key={mapSrc}
            title="Mapa del viaje"
            src={mapSrc}
            className="h-[420px] w-full lg:h-full lg:min-h-[500px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
