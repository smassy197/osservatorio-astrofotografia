export const perData = (a, b) => b.data.date - a.data.date;
export function miniatura(foto) {
  const d = foto.data;
  if (d.immagine) return d.immagine;
  const t = d.telescopius?.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1];
  if (t) return t;
  return /\.(jpe?g|png|webp|gif)(\?|$)/i.test(d.image_url || "") ? d.image_url : "";
}
