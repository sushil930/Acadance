import 'firebase/auth';

declare module 'firebase/auth' {
  interface ReactNativeAsyncStorage {
    getItem(key: string): Promise<string | null>;
    setItem(key: string, value: string): Promise<void>;
    removeItem(key: string): Promise<void>;
  }

  /** Available at runtime via Metro's react-native resolution of @firebase/auth */
  export function getReactNativePersistence(storage: ReactNativeAsyncStorage): Persistence;
}
