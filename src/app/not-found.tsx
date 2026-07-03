import Link from "next/link";

export default function PaginaNoEncontrada() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h1 className="text-6xl font-bold text-primario-500">404</h1>
      <p className="mt-4 text-lg text-neutral-600">Pagina no encontrada</p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-primario-500 px-4 py-2 text-sm text-white hover:bg-primario-600"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
