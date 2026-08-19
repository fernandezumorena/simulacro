import { Star } from "lucide-react";

const franjas = [
  { label: "AM", ejemplo: "Desayuno + caminata por el centro" },
  { label: "MD", ejemplo: "Museo / almuerzo" },
  { label: "PM", ejemplo: "Cena / paseo nocturno" },
];

export default function ItinerarioPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Itinerario
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Actividades por franja horaria (AM / MD / PM), calificadas con
        estrellas según las ganas de hacerlas, para elegir el plan final.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {franjas.map(({ label, ejemplo }) => (
          <div
            key={label}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">
              {label}
            </div>
            <div className="rounded-lg border border-dashed border-zinc-300 p-4 dark:border-zinc-700">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                {ejemplo}
              </p>
              <div className="mt-2 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < 3
                        ? "h-4 w-4 fill-amber-400 text-amber-400"
                        : "h-4 w-4 text-zinc-300 dark:text-zinc-700"
                    }
                  />
                ))}
              </div>
            </div>
            <div className="mt-3 text-center text-xs text-zinc-400">
              Próximamente: agregar actividades
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
