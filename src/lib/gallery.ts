import fs from "fs";
import path from "path";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  tags: string[];
  featured: boolean;
  order: number;
  dateAdded: string;
}

const GALLERY_PATH = path.join(process.cwd(), "content", "gallery.json");

export function getGalleryImages(): GalleryImage[] {
  const data = fs.readFileSync(GALLERY_PATH, "utf-8");
  const images: GalleryImage[] = JSON.parse(data);
  return images.sort((a, b) => a.order - b.order);
}

export function getFeaturedImages(): GalleryImage[] {
  return getGalleryImages().filter((img) => img.featured);
}

export function getGalleryImageById(id: string): GalleryImage | undefined {
  return getGalleryImages().find((img) => img.id === id);
}

export function saveGalleryImages(images: GalleryImage[]): void {
  fs.writeFileSync(GALLERY_PATH, JSON.stringify(images, null, 2), "utf-8");
}

export function addGalleryImage(image: GalleryImage): void {
  const images = getGalleryImages();
  images.push(image);
  saveGalleryImages(images);
}

export function updateGalleryImage(
  id: string,
  updates: Partial<GalleryImage>
): void {
  const images = getGalleryImages();
  const index = images.findIndex((img) => img.id === id);
  if (index !== -1) {
    images[index] = { ...images[index], ...updates };
    saveGalleryImages(images);
  }
}

export function deleteGalleryImage(id: string): void {
  const images = getGalleryImages().filter((img) => img.id !== id);
  saveGalleryImages(images);
}
