import DisenoPublico from "@/src/app/(publico)/layout";
import { servicioProgramas } from "@/src/servicios/servicios";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";

export default async function PaginaProgramas() {
  let programas: Awaited<ReturnType<typeof servicioProgramas.listar>>;
  try {
    programas = await servicioProgramas.listar();
  } catch {
    return (
      <DisenoPublico>
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h1 className="text-3xl font-bold text-neutral-900">Programas</h1>
          <p className="mt-4 text-neutral-600">No se pudieron cargar los programas en este momento.</p>
        </div>
      </DisenoPublico>
    );
  }

  return (
    <DisenoPublico>
      <div className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-3xl font-bold text-neutral-900">Nuestros Programas</h1>
        <p className="mt-3 text-neutral-600">
          Conoce nuestra oferta academica de posgrado disenada para impulsar tu desarrollo profesional.
        </p>

        {programas.contenido.length === 0 ? (
          <p className="mt-12 text-center text-neutral-500">No hay programas disponibles en este momento.</p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programas.contenido.map((programa) => (
              <Link
                key={programa.id}
                href={`/programas/${programa.slug}`}
                className="group rounded-lg border bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 h-40 rounded-md bg-gradient-to-br from-primario-100 to-primario-200 flex items-center justify-center">
                  <BookOpen className="h-12 w-12 text-primario-500" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primario-500 transition-colors">
                  {programa.nombre}
                </h3>
                {programa.modalidad && (
                  <p className="mt-1 text-sm text-neutral-500">{programa.modalidad}</p>
                )}
                {programa.duracionMeses && (
                  <div className="mt-2 flex items-center gap-1 text-xs text-neutral-400">
                    <Clock className="h-3 w-3" />
                    {programa.duracionMeses} meses
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </DisenoPublico>
  );
}
