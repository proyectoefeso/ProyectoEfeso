// Tipos de contenido que se cargan desde Pages CMS (ver .pages.yml)
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Las fechas se guardan como AAAA-MM-DD. Se normalizan a texto para no depender de la zona horaria.
const fecha = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
);
const fechaOpcional = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v === '' ? undefined : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
);
const texto = z.string().nullish().transform((v) => v ?? '');

const actividades = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/actividades' }),
  schema: z.object({
    titulo: z.string(),
    fecha,
    hasta: fechaOpcional,
    horario: texto,
    lugar: texto,
    descripcion: texto,
    flyer: texto,
    boton: texto,
    link: texto,
    ejemplo: z.boolean().default(false),
  }),
});

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: z.object({
    titulo: z.string(),
    fecha,
    categoria: texto,
    imagen: texto,
    resumen: texto,
    autor: texto,
    borrador: z.boolean().default(false),
    ejemplo: z.boolean().default(false),
  }),
});

const grupos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/grupos' }),
  schema: z.object({
    nombre: z.string(),
    icono: z.string().default('stars'),
    descripcion: texto,
    cuando: texto,
    orden: z.number().default(10),
    ejemplo: z.boolean().default(false),
  }),
});

const musica = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/musica' }),
  schema: z.object({
    titulo: z.string(),
    detalle: texto,
    plataforma: z.enum(['youtube', 'spotify', 'otra']).default('spotify'),
    link: z.string(),
    destacado: z.boolean().default(false),
    portada: texto,
    credito: texto,
    orden: z.number().default(10),
  }),
});

export const collections = { actividades, articulos, grupos, musica };
