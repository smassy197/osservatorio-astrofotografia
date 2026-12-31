import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const fotografie = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/fotografie'
  }),
  schema: z.object({
    immagine: z.string().optional(),
    title: z.string(),
    oggetto: z.string(),
    catalogo: z.string().optional(),
    date: z.coerce.date(),
    luogo: z.string().optional(),
    telescopius: z.string().optional(),
    image_url: z.string().optional(),
    strumentazione: z.union([z.string(), z.array(z.string())]).optional(),
    filtri: z.union([z.string(), z.array(z.string())]).optional(),
    acquisizione: z.object({
      ha: z.string().optional(),
      oiii: z.string().optional(),
      sii: z.string().optional(),
      luminanza: z.string().optional(),
      rgb: z.string().optional(),
      totale: z.string().optional(),
    }).optional(),
    software: z.union([z.string(), z.array(z.string())]).optional(),
  }),
});

const sessioni = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/sessioni'
  }),
  schema: z.object({
    title: z.string(),
    fotografia: z.string(),
    date: z.coerce.date(),
    preparazione: z.string().optional(),
    acquisizione: z.string().optional(),
    problemi: z.string().optional(),
    elaborazione: z.string().optional(),
  }),
});

const laboratorio = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/laboratorio'
  }),
  schema: z.object({
    title: z.string(),
    categoria: z.string(),
    date: z.coerce.date(),
    stato: z.string().optional(),
    descrizione: z.string().optional(),
    immagini: z.array(z.string()).optional(),
    materiali: z.string().optional(),
    codice: z.string().optional(),
  }),
});

const codici = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/codici'
  }),
  schema: z.object({
    title: z.string(),
    categoria: z.string(),
    date: z.coerce.date(),
    descrizione: z.string().optional(),
    immagini: z.array(z.string()).optional(),
    tecnologia: z.string().optional(),
    github: z.string().optional(),
    download: z.string().optional(),
  }),
});

const strumentazione = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/strumentazione'
  }),
  schema: z.object({
    title: z.string(),
    categoria: z.string(),
    modello: z.string().optional(),
    descrizione: z.string().optional(),
    immagini: z.array(z.string()).optional(),
    specifiche: z.string().optional(),
    link: z.string().optional(),
  }),
});

export const collections = { fotografie, sessioni, laboratorio, codici, strumentazione };