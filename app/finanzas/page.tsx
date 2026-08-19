import { PieChart, Wallet, ListChecks } from "lucide-react";

export default function FinanzasPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Finanzas
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Gastos compartidos, presupuesto por categoría y el resumen final del
        viaje.
      </p>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-3 flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-50">
            <Wallet className="h-5 w-5" />
            Presupuesto por categoría
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Inicial vs. final, carga manual por categoría (alojamiento,
            comida, transporte, actividades, etc.).
          </p>
          <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-400 dark:border-zinc-700">
            Próximamente
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-3 flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-50">
            <ListChecks className="h-5 w-5" />
            Gastos compartidos
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Cargá cada gasto, quién pagó y entre quiénes se reparte.
          </p>
          <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-400 dark:border-zinc-700">
            Próximamente
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-3 flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-50">
            <PieChart className="h-5 w-5" />
            Gráfico por categoría
          </div>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Torta con la distribución del gasto por categoría.
          </p>
          <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-400 dark:border-zinc-700">
            Próximamente
          </div>
        </div>
      </div>
    </div>
  );
}
