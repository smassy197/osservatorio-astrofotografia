import { getCollection } from "astro:content";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { miniatura } from "../../data/foto.js";

// Crea, durante la compilazione, una copia leggera (600 px) di ogni fotografia
export async function getStaticPaths() {
  const foto = await getCollection("fotografie");
  return foto.filter(miniatura).map((f) => ({ params: { id: f.id }, props: { src: miniatura(f) } }));
}

export async function GET({ props: { src } }) {
  try {
    const originale = /^https?:/.test(src)
      ? Buffer.from(await (await fetch(src)).arrayBuffer())
      : await readFile(path.join(process.cwd(), "public", decodeURI(src)));
    const piccola = await sharp(originale).resize({ width: 600, withoutEnlargement: true }).webp({ quality: 75 }).toBuffer();
    return new Response(piccola, { headers: { "Content-Type": "image/webp" } });
  } catch (errore) {
    console.warn("Miniatura non creata:", src, errore.message);
    return new Response(null, { status: 404 });
  }
}
