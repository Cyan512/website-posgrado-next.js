import Encabezado from "@/src/componentes/navegacion/Encabezado";
import PiePagina from "@/src/componentes/navegacion/PiePagina";
import type { ReactNode } from "react";

export default function DisenoPublico({ children }: { children: ReactNode }) {
  return (
    <>
      <Encabezado />
      <main className="flex-1">{children}</main>
      <PiePagina />
    </>
  );
}
