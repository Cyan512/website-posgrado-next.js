import DisenoPublico from "@/src/app/(publico)/layout";
import { servicioTiposPrograma } from "@/src/servicios/servicios";
import Link from "next/link";
import Image from "next/image";

export default async function PaginaTiposPrograma() {
  let tipos: Awaited<ReturnType<typeof servicioTiposPrograma.listar>>;
  try { tipos = await servicioTiposPrograma.listar(); } catch {
    return <DisenoPublico><div className="mx-auto max-w-7xl px-4 py-16 text-center"><h1 className="text-3xl font-bold">Tipos de Programa</h1><p className="mt-4 text-neutral-600">No se pudieron cargar los tipos de programa.</p></div></DisenoPublico>;
  }
  return (
    <DisenoPublico>
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold">Tipos de Programa</h1>
        <p className="mt-3 text-neutral-600">Conoce los diferentes tipos de programas de posgrado que ofrecemos.</p>
        {tipos.contenido.length === 0 ? (
          <p className="mt-8 text-center text-neutral-500">No hay tipos de programa disponibles.</p>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tipos.contenido.map(t => (
              <Link key={t.id} href={`/tipos-programa/${t.slug}`} className="group overflow-hidden rounded-lg border bg-white transition-shadow hover:shadow-md">
                {t.cardImageUrl ? (
                  <div className="relative h-40 w-full"><Image src={t.cardImageUrl} alt={t.nombre} fill className="object-cover" /></div>
                ) : (
                  <div className="h-40 bg-gradient-to-br from-primario-100 to-secundario-100" />
                )}
                <div className="p-6">
                  <h3 className="text-lg font-bold group-hover:text-primario-500 transition-colors">{t.nombre}</h3>
                  <p className="mt-2 text-sm text-primario-500 group-hover:underline">Ver programas →</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </DisenoPublico>
  );
}
