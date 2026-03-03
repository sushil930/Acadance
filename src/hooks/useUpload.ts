/**
 * Upload hook — orchestrates: file pick → Cloudinary upload → Firestore save.
 * Manages the full upload state machine: idle → picking → uploading → saving → success | error.
 */
import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import { uploadToCloudinary, formatFileSize } from '../services/cloudinaryService';
import { createPost } from '../services/postService';
import { useAuthStore } from '../store/authStore';
import { PostType } from '../types';
import { doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../config/firebase';

type UploadStatus = 'idle' | 'picking' | 'uploading' | 'saving' | 'success' | 'error';

interface PickedFile {
  uri: string;
  name: string;
  size: number;
  sizeFormatted: string;
}

interface UploadState {
  status: UploadStatus;
  pickedFile: PickedFile | null;
  error: string | null;
}

export function useUpload() {
  const user = useAuthStore((s) => s.user);
  const [state, setState] = useState<UploadState>({
    status: 'idle',
    pickedFile: null,
    error: null,
  });

  /** Open the document picker for PDF/DOC files. */
  const pickFile = async (): Promise<void> => {
    setState((s) => ({ ...s, status: 'picking', error: null }));
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          'application/pdf',
          'application/msword',
          'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        setState((s) => ({ ...s, status: 'idle' }));
        return;
      }

      const asset = result.assets[0];
      setState({
        status: 'idle',
        pickedFile: {
          uri: asset.uri,
          name: asset.name,
          size: asset.size ?? 0,
          sizeFormatted: formatFileSize(asset.size ?? 0),
        },
        error: null,
      });
    } catch (error) {
      setState({ status: 'error', pickedFile: null, error: 'Failed to pick file.' });
    }
  };

  /**
   * Upload the picked file to Cloudinary, then save the Post doc to Firestore.
   * Requires all metadata fields from the UploadScreen form.
   */
  const submit = async (metadata: {
    title: string;
    description: string;
    subject: string;
    year: string;
    type: PostType;
  }): Promise<void> => {
    if (!user) throw new Error('User not authenticated');
    if (!state.pickedFile) throw new Error('No file selected');

    setState((s) => ({ ...s, status: 'uploading', error: null }));

    try {
      // Step 1: Upload to Cloudinary
      const cloudResult = await uploadToCloudinary(
        state.pickedFile.uri,
        state.pickedFile.name,
        user.uid,
      );

      // Step 2: Save post metadata to Firestore
      setState((s) => ({ ...s, status: 'saving' }));
      await createPost({
        title: metadata.title,
        description: metadata.description,
        subject: metadata.subject,
        year: metadata.year,
        type: metadata.type,
        cloudinaryPublicId: cloudResult.publicId,
        cloudinaryUrl: cloudResult.url,
        cloudinaryFormat: cloudResult.format,
        fileName: state.pickedFile.name,
        fileSize: formatFileSize(cloudResult.bytes),
        uploadedBy: user.uid,
        uploaderName: user.name,
        timestamp: Date.now(),
        downloadCount: 0,
        bookmarkCount: 0,
      });

      // Step 3: Increment user's total uploads
      await updateDoc(doc(db, 'users', user.uid), {
        totalUploads: increment(1),
      });

      setState({ status: 'success', pickedFile: null, error: null });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Upload failed. Please try again.';
      setState((s) => ({ ...s, status: 'error', error: message }));
      throw error;
    }
  };

  /** Reset the upload state machine back to idle. */
  const reset = (): void => {
    setState({ status: 'idle', pickedFile: null, error: null });
  };

  return {
    ...state,
    pickFile,
    submit,
    reset,
  };
}
