"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wallet,
  MapPin,
  CalendarDays,
  Image as ImageIcon,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/finanzas", label: "Finanzas", icon: Wallet },
  { href: "/lugares", label: "Lugares", icon: MapPin },
  { href: "/itinerario", label: "Itinerario", icon: CalendarDays },
  { href: "/fotos", label: "Fotos", icon: ImageIcon },
  { href: "/informacion", label: "Información", icon: Info },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-4 py-3">
        <Link
          href="/"
          className="mr-4 whitespace-nowrap text-lg font-semibold"
        >
          Mi Viaje
        </Link>
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
                active
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
