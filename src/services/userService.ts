/**
 * Firestore user profile service — CRUD operations on /users/{uid}.
 * Pure async functions, no UI, no state.
 */
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { User } from '../types';

/** Create a new user profile document in Firestore after signup. */
export async function createUserProfile(user: User): Promise<void> {
  await setDoc(doc(db, 'users', user.uid), user);
}

/** Fetch a user profile by UID. Returns null if not found. */
export async function getUserProfile(uid: string): Promise<User | null> {
  const snapshot = await getDoc(doc(db, 'users', uid));
  if (!snapshot.exists()) return null;
  return snapshot.data() as User;
}

/** Update only the display name on the user profile. */
export async function updateUserName(uid: string, name: string): Promise<void> {
  await updateDoc(doc(db, 'users', uid), { name });
}
