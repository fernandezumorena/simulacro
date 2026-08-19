import { Home, FileText, Plane } from "lucide-react";

const bloques = [
  {
    title: "Housing",
    desc: "Alojamiento: dirección, check-in/check-out, contacto.",
    icon: Home,
  },
  {
    title: "Papeles",
    desc: "Documentos, seguros, reservas y otra info importante.",
    icon: FileText,
  },
  {
    title: "Transporte",
    desc: "Pasajes de avión/micro, traslados y horarios.",
    icon: Plane,
  },
];

export default function InformacionPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Información general
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Todo lo logístico del viaje en un solo lugar.
      </p>

      <div className="grid gap-4 sm:grid-cols-3">
        {bloques.map(({ title, desc, icon: Icon }) => (
          <div
            key={title}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="mb-3 flex items-center gap-2 font-medium text-zinc-900 dark:text-zinc-50">
              <Icon className="h-5 w-5" />
              {title}
            </div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{desc}</p>
            <div className="mt-4 rounded-lg border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-400 dark:border-zinc-700">
              Próximamente
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
