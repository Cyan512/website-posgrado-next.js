import { configuracionEntorno } from "@/src/configuracion/configuracionEntorno";

interface OpcionesPeticion {
  etiquetas?: string[];
  revalidar?: number | false;
}

async function peticion<T>(ruta: string, opciones?: RequestInit & OpcionesPeticion): Promise<T> {
  const { etiquetas, revalidar, ...restoOpciones } = opciones || {};

  const url = `${configuracionEntorno.apiUrl}${ruta}`;

  const respuesta = await fetch(url, {
    ...restoOpciones,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${configuracionEntorno.apiKey}`,
      ...restoOpciones?.headers,
    },
    next: {
      tags: etiquetas,
      revalidate: revalidar,
    },
  });

  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  return respuesta.json();
}

export async function obtener<T>(ruta: string, etiquetas?: string[], revalidar?: number): Promise<T> {
  return peticion<T>(ruta, {
    method: "GET",
    etiquetas,
    revalidar,
  });
}

export async function enviar<T>(ruta: string, cuerpo: unknown): Promise<T> {
  return peticion<T>(ruta, {
    method: "POST",
    body: JSON.stringify(cuerpo),
  });
}
