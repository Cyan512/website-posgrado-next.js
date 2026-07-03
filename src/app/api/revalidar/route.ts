import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function POST(peticion: NextRequest) {
  try {
    const cuerpo = await peticion.json();
    const etiqueta = cuerpo.etiqueta as string;

    if (!etiqueta) {
      return NextResponse.json({ error: "Etiqueta requerida" }, { status: 400 });
    }

    revalidateTag(etiqueta, "/");

    return NextResponse.json({ revalidado: true, etiqueta });
  } catch {
    return NextResponse.json({ error: "Error al revalidar" }, { status: 500 });
  }
}
