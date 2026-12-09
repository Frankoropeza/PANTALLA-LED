import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tipo: z.enum(['Exterior', 'Interior', 'Flexible', 'Personalizado']),
    pixelPitch: z.string(),
    luminosidad: z.string().optional(),
    resolucion: z.string().optional(),
    image: z.string().optional(),
    precio: z.string().optional(),
    destacado: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

const servicios = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/servicios' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string().optional(),
    order: z.number().default(0),
  }),
});


// ── Blog (cluster Tier 2) ────────────────────────────────────────────────────
// Guías de apoyo que resuelven la duda previa a la compra y empujan a la página
// Tier 1 que corresponde (catálogo, ficha de producto o servicio). Cada artículo
// declara a qué página Tier 1 da soporte: sin ese campo no compila, para que
// ninguna guía quede sin destino comercial.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(70).max(160),
    /** Nivel del cluster: 2 = guía de apoyo a una página Tier 1. */
    tier: z.number().int().default(2),
    eyebrow: z.string(),
    /** Entradilla del hero: la respuesta corta, antes de entrar al detalle. */
    resumen: z.string().min(80),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Páginas Tier 1 a las que da soporte este artículo (mínimo una). */
    soporta: z.array(z.object({ label: z.string(), href: z.string() })).min(1),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(4),
    /** Otros artículos del cluster: máximo 3 (regla de interlinking). */
    relacionados: z.array(z.string()).max(3).default([]),
    order: z.number().default(0),
  }),
})

export const collections = { productos, servicios, blog };
