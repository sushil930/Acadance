/**
 * Cloudinary configuration for file uploads.
 * Uses an unsigned upload preset — no backend signing required for MVP.
 * Files are uploaded to the "acadence/{uid}" folder on Cloudinary.
 */
export const CLOUDINARY_CONFIG = {
  cloudName: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME!,
  uploadPreset: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET!, // unsigned preset
  folder: 'acadence',
};

/** Returns the Cloudinary raw upload endpoint URL */
export const getCloudinaryUploadUrl = (): string =>
  `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/raw/upload`;
