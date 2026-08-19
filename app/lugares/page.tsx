export default function LugaresPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Lugares
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Mapa del viaje con los lugares que quieren visitar. Cambiá el destino
        en el mapa de abajo por el de tu viaje.
      </p>

      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        <iframe
          title="Mapa del viaje"
          src="https://www.google.com/maps?q=Buenos+Aires,+Argentina&output=embed"
          className="h-[420px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
