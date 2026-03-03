# Acadence — AI Coding Agent Instructions

## Project Overview

Acadence is a cross-platform mobile app (Android + iOS) for university students to share academic resources (PYQs, notes, research papers). Single codebase, built with React Native + Expo SDK 50+, TypeScript strict mode.

## Tech Stack (exact versions matter)

- **Framework:** React Native 0.73+ / Expo SDK 50+
- **Language:** TypeScript 5.x with `"strict": true`
- **UI:** React Native Paper 5.x (Material Design 3) — use `Button`, `TextInput`, `Chip`, `Snackbar`, `Card` from this library
- **Navigation:** React Navigation v6 — Stack + Bottom Tabs
- **State:** Zustand 4.x (global), `useState` (local) — no Redux, no Context for state
- **Auth + DB:** Firebase 10.x (Auth + Firestore only) — **NO Firebase Storage**
- **File CDN:** Cloudinary (upload via REST API, serve via CDN URL)
- **File handling:** `expo-document-picker`, `expo-file-system`, `expo-sharing`
- **PDF rendering:** `react-native-pdf` (loads directly from Cloudinary URL)

## Architecture Pattern

```
Screen (UI only) → Hook (business logic) → Service (external API) + Store (Zustand state)
```

- **`src/services/`** — Pure async functions for Firebase Auth, Firestore CRUD, Cloudinary uploads. No UI, no state.
- **`src/store/`** — Zustand stores (`authStore.ts`, `feedStore.ts`). Minimal — just state + setters.
- **`src/hooks/`** — Custom hooks compose services + stores. All business logic lives here.
- **`src/screens/`** — Functional components that ONLY render UI and call hooks. No direct Firebase/Cloudinary calls.
- **`src/components/`** — Reusable UI: `PostCard`, `FilterChips`, `EmptyState`, `LoadingSkeleton`.

## Data Models (Firestore)

Two collections: `/users/{uid}` and `/posts/{postId}`. Key interfaces in `src/types/index.ts`:

- **Post.type** is a union: `'PYQ' | 'Notes' | 'Research Paper' | 'Other'`
- **Cloudinary fields on Post:** `cloudinaryPublicId`, `cloudinaryUrl`, `cloudinaryFormat`
- **No Firebase Storage URLs** — all file URLs are Cloudinary `secure_url`s
- Timestamps are `number` (epoch ms), not Firestore `Timestamp`

## Cloudinary Upload Flow

```
expo-document-picker → POST to https://api.cloudinary.com/v1_1/{cloud_name}/raw/upload
  (with upload_preset + folder = "acadence/{uid}")
→ Response: { secure_url, public_id, format, bytes }
→ Save Post doc to Firestore with cloudinaryUrl = secure_url
```

Upload logic lives in `src/services/cloudinaryService.ts`. The hook `src/hooks/useUpload.ts` orchestrates: pick → upload → save → feedback.

## Code Standards (enforced)

1. **TypeScript strict** — no `any` types. Define interfaces for all data shapes.
2. **`StyleSheet.create()`** for all styles — no inline style objects.
3. **Functional components + hooks only** — no class components.
4. **Full try/catch** on every async operation; surface errors via Paper `Snackbar`.
5. **Loading states** for all async UI (use `ActivityIndicator` with descriptive text).
6. **Comments** on non-obvious logic; no commented-out code.
7. Env vars prefixed `EXPO_PUBLIC_` (Expo convention for client-side access).

## Navigation Structure

```
RootNavigator (Stack)
  ├── SplashScreen (checks onAuthStateChanged → redirects)
  ├── AuthStack (Stack): LoginScreen, SignupScreen
  ├── MainTabs (Bottom Tabs): HomeScreen, SearchScreen, UploadScreen, ProfileScreen
  └── PostDetailScreen (modal from Home or Search)
```

The Upload tab uses amber `#FFB300` highlight to stand out.

## UI Conventions

- **Colors:** Primary `#1565C0`, Secondary/Accent `#FFB300`, Background `#FAFAFA`, Error `#C62828`
- **Cards:** 12dp corner radius, 2dp elevation
- **Inputs:** Paper `TextInput` with `mode="outlined"`
- **Buttons:** Paper `Button` with `mode="contained"` (primary) or `mode="outlined"` (secondary)
- **Filters:** Paper `Chip` in horizontal `ScrollView`
- **Feedback:** Paper `Snackbar` at bottom for success/error messages
- **Both Light and Dark mode** via Paper theming

## Key Patterns to Follow

- **Pagination:** Firestore `orderBy('timestamp', 'desc')`, `limit(10)`, `startAfter(lastDoc)`. Load more on `FlatList.onEndReached`.
- **Search:** Server-side filter by subject/year/type via Firestore `where()`. Client-side keyword filter on title/description (Firestore has no full-text search).
- **File size display:** Format bytes to human-readable string (e.g., "2.3 MB") before saving to Post.
- **Download flow:** `expo-file-system.downloadAsync()` → `expo-sharing.shareAsync()` → increment `downloadCount` via Firestore `increment(1)`.

## File Creation Conventions

When creating new files, follow this import order:
1. React/React Native imports
2. Expo imports
3. Third-party libraries (Firebase, Zustand, Paper)
4. Local imports (`../services/`, `../store/`, `../types/`)

Export service functions as named exports. Export hooks as named exports. Export screens as default exports.
