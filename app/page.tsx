import FinanzasPage from "./finanzas/page";
import LugaresPage from "./lugares/page";
import ItinerarioPage from "./itinerario/page";
import FotosPage from "./fotos/page";
import InformacionPage from "./informacion/page";

const previewSections = [
  { id: "finanzas", Component: FinanzasPage },
  { id: "lugares", Component: LugaresPage },
  { id: "itinerario", Component: ItinerarioPage },
  { id: "fotos", Component: FotosPage },
  { id: "informacion", Component: InformacionPage },
] as const;

export default function Home() {
  return (
    <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
      {previewSections.map(({ id, Component }) => (
        <section key={id} id={id}>
          <Component />
        </section>
      ))}
    </div>
  );
}
