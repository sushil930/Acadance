/**
 * Auth hook — composes authService + userService + authStore.
 * All auth business logic lives here. Screens only call this hook.
 */
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store/authStore';
import { signUp, signIn, signOutUser, resetPassword } from '../services/authService';
import { createUserProfile, getUserProfile } from '../services/userService';
import { User } from '../types';

export function useAuth() {
  const { user, loading, setUser, clearUser, setLoading } = useAuthStore();

  // Listen to Firebase auth state on mount
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const profile = await getUserProfile(firebaseUser.uid);
          setUser(profile);
        } catch {
          // Profile fetch failed — clear and let user re-auth
          clearUser();
        }
      } else {
        clearUser();
      }
    });
    return unsubscribe;
  }, [setUser, clearUser]);

  /** Sign up, create Firestore profile, and update store. */
  const handleSignUp = async (
    email: string,
    password: string,
    name: string,
    university: string,
    department: string,
  ): Promise<void> => {
    setLoading(true);
    try {
      const firebaseUser = await signUp(email, password);
      const newUser: User = {
        uid: firebaseUser.uid,
        name,
        email,
        university,
        department,
        createdAt: Date.now(),
        totalUploads: 0,
      };
      await createUserProfile(newUser);
      setUser(newUser);
    } catch (error) {
      setLoading(false);
      throw error; // re-throw so the screen can show a Snackbar
    }
  };

  /** Sign in and fetch existing Firestore profile into store. */
  const handleSignIn = async (
    email: string,
    password: string,
  ): Promise<void> => {
    setLoading(true);
    try {
      const firebaseUser = await signIn(email, password);
      const profile = await getUserProfile(firebaseUser.uid);
      setUser(profile);
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  /** Sign out and clear local state. */
  const handleSignOut = async (): Promise<void> => {
    await signOutUser();
    clearUser();
  };

  /** Send password reset email. */
  const handleResetPassword = async (email: string): Promise<void> => {
    await resetPassword(email);
  };

  return {
    user,
    loading,
    signUp: handleSignUp,
    signIn: handleSignIn,
    signOut: handleSignOut,
    resetPassword: handleResetPassword,
  };
}
