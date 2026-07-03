"use client";

export default function PaginaError({ reiniciar }: { reiniciar: () => void }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-red-600">500</h1>
      <p className="mt-4 text-lg text-neutral-600">Error interno del servidor</p>
      <button
        onClick={reiniciar}
        className="mt-6 rounded-md bg-primario-500 px-4 py-2 text-sm text-white hover:bg-primario-600"
      >
        Reintentar
      </button>
    </div>
  );
}
