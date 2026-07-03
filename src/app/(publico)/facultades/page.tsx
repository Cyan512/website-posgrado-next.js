import DisenoPublico from "@/src/app/(publico)/layout";
import { servicioFacultades } from "@/src/servicios/servicios";
import Link from "next/link";

export default async function PaginaFacultades() {
  let facultades: Awaited<ReturnType<typeof servicioFacultades.listar>>;
  try { facultades = await servicioFacultades.listar(); } catch {
    return <DisenoPublico><div className="mx-auto max-w-7xl px-4 py-16 text-center"><h1 className="text-3xl font-bold">Facultades</h1><p className="mt-4 text-neutral-600">No se pudieron cargar las facultades.</p></div></DisenoPublico>;
  }
  return (
    <DisenoPublico>
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Facultades</h1>
        <p className="mt-3 text-neutral-600">Conoce nuestras facultades y sus programas de posgrado.</p>
        {facultades.contenido.length === 0 ? (
          <p className="mt-8 text-center text-neutral-500">No hay facultades disponibles.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facultades.contenido.map(f => (
              <Link key={f.id} href={`/facultades/${f.slug}`} className="group rounded-lg border bg-white p-8 text-center transition-shadow hover:shadow-md">
                <h3 className="text-xl font-bold group-hover:text-primario-500 transition-colors">{f.nombre}</h3>
                <p className="mt-3 text-sm text-primario-500 group-hover:underline">Ver programas →</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DisenoPublico>
  );
}
