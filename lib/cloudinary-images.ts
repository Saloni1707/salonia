import { v2 as cloudinary } from "cloudinary";

function publicIdFromUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.hostname !== "res.cloudinary.com" || !url.pathname.startsWith(`/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload/`)) return null;
    const path = url.pathname.split("/image/upload/")[1];
    const parts = path.split("/").filter(Boolean);
    while (parts[0]?.includes(",") || /^c_/.test(parts[0] ?? "")) parts.shift();
    if (/^v\d+$/.test(parts[0] ?? "")) parts.shift();
    const last = parts.pop();
    if (!last) return null;
    parts.push(last.replace(/\.[^.]+$/, ""));
    const publicId = parts.join("/");
    return publicId.startsWith("portfolio/") ? publicId : null;
  } catch {
    return null;
  }
}

export function articleImageUrls(article: { imageUrl?: string; body?: string }) {
  const urls = new Set<string>();
  if (article.imageUrl) urls.add(article.imageUrl);
  for (const match of article.body?.matchAll(/\[\[image:(https?:\/\/[^\]\s]+)\]\]/g) ?? []) urls.add(match[1]);
  return urls;
}

export async function deleteCloudinaryImages(urls: Iterable<string>) {
  const ids = new Set([...urls].map(publicIdFromUrl).filter((id): id is string => Boolean(id)));
  const results = await Promise.all([...ids].map((publicId) => cloudinary.uploader.destroy(publicId)));
  return results.every((result) => result.result === "ok" || result.result === "not found");
}
