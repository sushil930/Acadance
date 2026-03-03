/**
 * Firebase Auth service — pure async functions, no UI, no state.
 * Handles email/password signup, signin, signout, and password reset.
 */
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '../config/firebase';

/** Create a new user with email and password. Returns the Firebase User. */
export async function signUp(email: string, password: string) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  return credential.user;
}

/** Sign in an existing user with email and password. Returns the Firebase User. */
export async function signIn(email: string, password: string) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

/** Sign out the current user and clear the Firebase session. */
export async function signOutUser() {
  await firebaseSignOut(auth);
}

/** Send a password reset email to the specified address. */
export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email);
}
