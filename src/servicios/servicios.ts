import { obtener } from "./clienteHttp";
import type { Programa, Facultad, TipoPrograma, PaginaRespuesta } from "@/src/tipos/tipos";
import type { Curso, ProgramaCurso } from "@/src/tipos/tipos";

const RAIZ_PUBLICA = "/api/public";

export const servicioProgramas = {
  listar: () => obtener<PaginaRespuesta<Programa>>(`${RAIZ_PUBLICA}/programas`, ["programas"], 300),
  obtenerPorSlug: (slug: string) => obtener<Programa>(`${RAIZ_PUBLICA}/programas/${slug}`, [`programa-${slug}`], 300),
};

export const servicioFacultades = {
  listar: () => obtener<PaginaRespuesta<Facultad>>(`${RAIZ_PUBLICA}/facultades`, ["facultades"], 600),
  obtenerPorSlug: (slug: string) => obtener<Facultad>(`${RAIZ_PUBLICA}/facultades/${slug}`, [`facultad-${slug}`], 600),
  listarProgramas: (slug: string) => obtener<PaginaRespuesta<Programa>>(`${RAIZ_PUBLICA}/facultades/${slug}/programas`, [`facultad-${slug}-programas`], 300),
};

export const servicioTiposPrograma = {
  listar: () => obtener<PaginaRespuesta<TipoPrograma>>(`${RAIZ_PUBLICA}/tipos-programa`, ["tipos-programa"], 600),
  obtenerPorSlug: (slug: string) => obtener<TipoPrograma>(`${RAIZ_PUBLICA}/tipos-programa/${slug}`, [`tipo-programa-${slug}`], 600),
  listarProgramas: (slug: string) => obtener<PaginaRespuesta<Programa>>(`${RAIZ_PUBLICA}/tipos-programa/${slug}/programas`, [`tipo-${slug}-programas`], 300),
};

export const servicioCursos = {
  listarPorPrograma: (slug: string) => obtener<ProgramaCurso[]>(`${RAIZ_PUBLICA}/programas/${slug}/cursos`, [`programa-${slug}-cursos`], 600),
};
