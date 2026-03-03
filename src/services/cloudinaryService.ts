/**
 * Cloudinary upload service — uploads files via REST API.
 * Flow: expo-document-picker → this service → Cloudinary CDN.
 * Returns { url, publicId, format, bytes } on success.
 */
import { CLOUDINARY_CONFIG, getCloudinaryUploadUrl } from '../config/cloudinary';
import { CloudinaryUploadResult } from '../types';

/**
 * Upload a local file to Cloudinary using an unsigned upload preset.
 * Files are stored under `acadence/{uid}/` in Cloudinary.
 *
 * @param fileUri  - Local file URI from expo-document-picker
 * @param fileName - Original file name (e.g. "math_pyq_2024.pdf")
 * @param uid      - Current user's UID, used as subfolder
 */
export async function uploadToCloudinary(
  fileUri: string,
  fileName: string,
  uid: string,
): Promise<CloudinaryUploadResult> {
  const uploadUrl = getCloudinaryUploadUrl();

  const formData = new FormData();
  formData.append('file', {
    uri: fileUri,
    name: fileName,
    type: 'application/pdf',
  } as unknown as Blob);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', `${CLOUDINARY_CONFIG.folder}/${uid}`);
  // Unique public ID to avoid collisions
  formData.append(
    'public_id',
    `${Date.now()}_${fileName.replace(/\.[^/.]+$/, '')}`,
  );

  const response = await fetch(uploadUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Cloudinary upload failed (${response.status}): ${errorText}`);
  }

  const data = await response.json();

  return {
    url: data.secure_url,
    publicId: data.public_id,
    format: data.format,
    bytes: data.bytes,
  };
}

/**
 * Convert raw bytes to a human-readable file size string.
 * Example: 2_400_000 → "2.3 MB"
 */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
