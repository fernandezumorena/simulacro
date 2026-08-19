import { ImagePlus } from "lucide-react";

export default function FotosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Fotos
      </h1>
      <p className="mb-8 mt-1 text-zinc-600 dark:text-zinc-400">
        Álbum compartido para subir las fotos del viaje.
      </p>

      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-white p-16 text-center dark:border-zinc-700 dark:bg-zinc-950">
        <ImagePlus className="mb-3 h-8 w-8 text-zinc-400" />
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Arrastrá tus fotos acá o hacé clic para subirlas
        </p>
        <p className="mt-1 text-xs text-zinc-400">
          Próximamente (se va a guardar en Supabase Storage)
        </p>
      </div>
    </div>
  );
}
