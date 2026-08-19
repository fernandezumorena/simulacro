import Link from "next/link";
import {
  Wallet,
  MapPin,
  CalendarDays,
  Image as ImageIcon,
  Info,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    href: "/finanzas",
    title: "Finanzas",
    desc: "Gastos compartidos, presupuesto inicial y final por categoría, y gráfico de torta.",
    icon: Wallet,
  },
  {
    href: "/lugares",
    title: "Lugares",
    desc: "Mapa del viaje con los puntos de interés.",
    icon: MapPin,
  },
  {
    href: "/itinerario",
    title: "Itinerario",
    desc: "Actividades por franja (AM / MD / PM) con calificación de estrellas.",
    icon: CalendarDays,
  },
  {
    href: "/fotos",
    title: "Fotos",
    desc: "Álbum compartido con las fotos del viaje.",
    icon: ImageIcon,
  },
  {
    href: "/informacion",
    title: "Información general",
    desc: "Housing, papeles y medios de transporte.",
    icon: Info,
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Organizá tu viaje
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Elegí una sección para empezar.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ href, title, desc, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
          >
            <Icon className="mb-3 h-6 w-6 text-zinc-700 dark:text-zinc-300" />
            <div className="flex items-center gap-1 font-medium text-zinc-900 dark:text-zinc-50">
              {title}
              <ArrowRight className="h-4 w-4 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
            </div>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              {desc}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
