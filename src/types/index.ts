/**
 * Core data models matching Firestore document schemas.
 * Firestore paths: /users/{uid} and /posts/{postId}
 */

/** User profile stored at /users/{uid} */
export interface User {
  uid: string;
  name: string;
  email: string;
  university: string;
  department: string;
  createdAt: number; // epoch ms
  totalUploads: number;
}

/** Resource type union — controls filter chips and badges */
export type PostType = 'PYQ' | 'Notes' | 'Research Paper' | 'Other';

/** Post document stored at /posts/{postId} */
export interface Post {
  id: string;
  title: string;
  description: string;
  subject: string;
  year: string; // e.g. "2023", "2024"
  type: PostType;

  // Cloudinary fields — NO Firebase Storage URLs
  cloudinaryPublicId: string; // e.g. "acadence/uid/filename"
  cloudinaryUrl: string; // Cloudinary secure delivery URL
  cloudinaryFormat: string; // "pdf", "docx", etc.

  fileName: string;
  fileSize: string; // human-readable, e.g. "2.3 MB"

  uploadedBy: string; // user uid
  uploaderName: string;
  timestamp: number; // epoch ms
  downloadCount: number;
  bookmarkCount: number;
}

/** Result returned from Cloudinary upload API */
export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  format: string;
  bytes: number;
}

/** Filters used in SearchScreen and Firestore queries */
export interface PostFilters {
  subject?: string;
  year?: string;
  type?: PostType;
}
