export const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

export function getCloudinaryUploadUrl(): string {
  return `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
}

export function getOptimizedImageUrl(
  url: string,
  options: { width?: number; height?: number; quality?: number } = {}
): string {
  const { width, height, quality = 80 } = options;

  // If it's already a Cloudinary URL, add transformations
  if (url.includes("res.cloudinary.com")) {
    const parts = url.split("/upload/");
    if (parts.length === 2) {
      const transforms: string[] = [`q_${quality}`, "f_auto"];
      if (width) transforms.push(`w_${width}`);
      if (height) transforms.push(`h_${height}`);
      return `${parts[0]}/upload/${transforms.join(",")}/${parts[1]}`;
    }
  }

  return url;
}

export function generateUploadSignature(
  timestamp: number,
  folder: string
): { signature: string; timestamp: number; folder: string } {
  // This would normally be done server-side with the API secret
  return {
    signature: "",
    timestamp,
    folder,
  };
}
