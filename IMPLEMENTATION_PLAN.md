# Acadence — Implementation Plan

> Derived from Acadence PRD v1.0 + camera/editor + settings/smart feed additions
> Total estimated effort: **19–24 days** across 10 development phases + 2 release phases

---

## Overview

Acadence is a cross-platform mobile app (React Native + Expo) for university students to discover, upload, and share academic resources (PYQs, notes, research papers). Backend: Firebase Auth + Firestore. File CDN: Cloudinary. State: Zustand.

This plan breaks the PRD into sequential, dependency-aware phases. Each phase produces a working, testable increment.

---

## Phase 1 — Project Bootstrapping & Service Configuration (Day 1)

**Goal:** Scaffold the Expo project, install all dependencies, wire up Firebase and Cloudinary configs, and establish the folder structure.

| # | Task | Details |
|---|---|---|
| 1.1 | Create Expo project | `npx create-expo-app Acadence --template blank-typescript` in the current directory |
| 1.2 | Install navigation deps | `@react-navigation/native`, `@react-navigation/stack`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context` |
| 1.3 | Install UI deps | `react-native-paper`, `react-native-vector-icons` |
| 1.4 | Install Firebase | `firebase` (v10.x — Auth + Firestore, NO Firebase Storage) |
| 1.5 | Install state management | `zustand` |
| 1.6 | Install Expo native packages | `expo-document-picker`, `expo-file-system`, `expo-sharing`, `expo-image`, `@react-native-async-storage/async-storage` |
| 1.7 | Install PDF viewer | `react-native-pdf`, `react-native-blob-util` |
| 1.8 | Create `src/` folder structure | `config/`, `types/`, `store/`, `services/`, `hooks/`, `navigation/`, `screens/`, `components/`, `constants/` |
| 1.9 | Create `.env` | All `EXPO_PUBLIC_FIREBASE_*` and `EXPO_PUBLIC_CLOUDINARY_*` variables (placeholder values) |
| 1.10 | Create `src/config/firebase.ts` | `initializeApp`, export `auth` and `db` |
| 1.11 | Create `src/config/cloudinary.ts` | Export `CLOUDINARY_CONFIG` and `getCloudinaryUploadUrl()` |
| 1.12 | Create `src/types/index.ts` | `User` and `Post` TypeScript interfaces exactly per PRD §5 |
| 1.13 | Configure `app.json` | Set name, slug, package `com.acadence.app`, icon/splash placeholders |
| 1.14 | Enable TS strict mode | `tsconfig.json` → `"strict": true` |
| 1.15 | Plan camera/editor deps (install in Phase 7) | `expo-camera`, `expo-image-picker`, `expo-image-manipulator`, `react-native-image-filter-kit`, `react-native-document-scanner-plugin`, `react-native-html-to-pdf`, ensure `react-native-gesture-handler` & `react-native-reanimated` are configured |

**Exit Criteria:** `npx expo start` launches successfully. All configs import without errors. `npx tsc --noEmit` passes.

---

## Phase 2 — Theme, Navigation Scaffold & Reusable Components (Days 2–3)

**Goal:** Set up the MD3 theme, all navigators, and shared UI components so screens can be built against a real navigation shell.

| # | Task | Details |
|---|---|---|
| 2.1 | Create `src/constants/colors.ts` | Primary `#1565C0`, Secondary `#FFB300`, Background `#FAFAFA`, Surface `#FFFFFF`, Error `#C62828`, Text Primary `#212121`, Text Secondary `#757575` |
| 2.2 | Configure `App.tsx` | Wrap app in `PaperProvider` with custom MD3 theme using color tokens; wrap in `NavigationContainer` |
| 2.3 | Create `RootNavigator.tsx` | Stack navigator: SplashScreen → AuthStack \| MainTabs; uses `onAuthStateChanged` to gate |
| 2.4 | Create `AuthStack.tsx` | Stack navigator: LoginScreen, SignupScreen |
| 2.5 | Create `MainTabs.tsx` | Bottom tab navigator: Home, Search, Upload (amber highlighted), Profile; icons from `react-native-vector-icons` |
| 2.6 | Create stub screens | Minimal placeholder for all 8 screens (Splash, Login, Signup, Home, Search, Upload, PostDetail, Profile) |
| 2.7 | Create `PostCard.tsx` | Card with title, subject chip, type chip, year badge, uploader name, download count, `onPress` prop |
| 2.8 | Create `EmptyState.tsx` | Icon + message + optional action button |
| 2.9 | Create `LoadingSkeleton.tsx` | Animated placeholder cards (3 skeleton cards) |
| 2.10 | Create `FilterChips.tsx` | Horizontal `ScrollView` of `Chip` components; props: `items[]`, `selected`, `onSelect` |

**Exit Criteria:** App launches, shows SplashScreen, navigates to Auth or Main tabs. All tab screens render their stubs. Components render in isolation.

**Dependencies:** Phase 1 complete.

---

## Phase 3 — Authentication (Days 4–5)

**Goal:** Full email/password auth with Firebase, session persistence, and Firestore user profile creation.

| # | Task | Details |
|---|---|---|
| 3.1 | Create `src/services/authService.ts` | Functions: `signUp(email, password)`, `signIn(email, password)`, `signOut()`, `resetPassword(email)` |
| 3.2 | Create `src/services/userService.ts` | Functions: `createUserProfile(user: User)`, `getUserProfile(uid)`, `updateUserName(uid, name)` |
| 3.3 | Create `src/store/authStore.ts` | Zustand store: `user: User \| null`, `loading: boolean`, `setUser()`, `clearUser()` |
| 3.4 | Create `src/hooks/useAuth.ts` | Wraps authService + authStore; exposes `login()`, `signup()`, `logout()`, `user`, `loading` |
| 3.5 | Build `SplashScreen.tsx` | App logo + tagline; listens to `onAuthStateChanged`; redirects to AuthStack or MainTabs |
| 3.6 | Build `LoginScreen.tsx` | Email + password TextInputs (outlined), Login button (contained), link to SignupScreen; form validation |
| 3.7 | Build `SignupScreen.tsx` | Name, email, university, department, password fields; on submit → Firebase signUp + save User doc to Firestore |
| 3.8 | Form validation | Empty field checks, email regex, password >= 8 chars; inline error messages via `HelperText` |
| 3.9 | Session persistence | Use `@react-native-async-storage/async-storage` to persist Firebase auth state across restarts |
| 3.10 | Wire RootNavigator auth gate | `onAuthStateChanged` → set authStore user → navigate accordingly |

**Exit Criteria:** Can sign up → user doc created in Firestore → auto-login → kill app → reopen → still logged in → logout → returns to LoginScreen.

**Dependencies:** Phase 2 complete (navigation shell exists).

---

## Phase 4 — Upload Feature with Cloudinary (Days 6–8)

**Goal:** Students can pick a PDF/DOC, fill in metadata, upload to Cloudinary, and save the post to Firestore.

| # | Task | Details |
|---|---|---|
| 4.1 | Create `src/services/cloudinaryService.ts` | `uploadToCloudinary(fileUri, fileName, uid, onProgress?)` → `{ url, publicId, format, bytes }` |
| 4.2 | Create `src/services/postService.ts` | `createPost(post: Omit<Post, 'id'>)` → writes to Firestore `/posts/{auto-id}` |
| 4.3 | Create `src/hooks/useUpload.ts` | Manages upload state machine: `idle → picking → uploading → saving → success \| error`; exposes `pickFile()`, `submit()`, `reset()` |
| 4.4 | Create predefined subject list | `src/constants/subjects.ts` — array of university subjects for the picker |
| 4.5 | Build `UploadScreen.tsx` | Title TextInput, Description TextInput (multiline), Subject picker (Modal + FlatList), Year picker (2020–2025), Type picker (PYQ/Notes/Research Paper/Other), File pick button, Submit button |
| 4.6 | File picker integration | `expo-document-picker` filtered to `application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document` |
| 4.7 | File preview | Show selected fileName + formatted fileSize below pick button |
| 4.8 | Upload progress UI | `ActivityIndicator` + percentage text during Cloudinary upload |
| 4.9 | Success/error feedback | Snackbar on success (form resets); Snackbar with descriptive error on failure |
| 4.10 | Increment `totalUploads` | After successful post creation, increment user's `totalUploads` in Firestore |

**Upload flow:** Pick file → Fill form → Submit → Upload to Cloudinary → Get `secure_url` + `public_id` → Save `Post` doc to Firestore → Show success.

**Exit Criteria:** Can upload a PDF, see it saved in Firestore with valid Cloudinary URL. URL loads the PDF in a browser.

**Dependencies:** Phase 3 complete (need authenticated user UID).

---

## Phase 5 — Home Feed (Days 9–10)

**Goal:** Paginated, pull-to-refresh feed of all uploaded resources, newest first.

| # | Task | Details |
|---|---|---|
| 5.1 | Add `getPosts(lastDoc?)` to `postService.ts` | Firestore query: `orderBy('timestamp', 'desc')`, `limit(10)`, `startAfter(lastDoc)` |
| 5.2 | Create `src/store/feedStore.ts` | Zustand: `posts[]`, `loading`, `refreshing`, `lastDoc`, `hasMore` |
| 5.3 | Create `src/hooks/usePosts.ts` | `loadInitial()`, `loadMore()`, `refresh()` — manages feedStore state |
| 5.4 | Build `HomeScreen.tsx` | FlatList of `PostCard` components; `onEndReached` → `loadMore()`; `RefreshControl` → `refresh()` |
| 5.5 | Loading skeleton | Show `LoadingSkeleton` while first batch loads |
| 5.6 | Empty state | Show `EmptyState` when 0 posts returned |
| 5.7 | Navigation to detail | `onPress` on PostCard → navigate to `PostDetailScreen` passing `post` object via route params |

**Exit Criteria:** Home feed shows uploaded posts in reverse chronological order. Scroll to load more. Pull to refresh. Empty state shown when no posts.

**Dependencies:** Phase 4 complete (need posts in Firestore to display).

---

## Phase 6 — Search & Filter (Days 11–12)

**Goal:** Keyword search + multi-filter (subject, year, type) against Firestore.

| # | Task | Details |
|---|---|---|
| 6.1 | Add `searchPosts(query, filters)` to `postService.ts` | Build Firestore query dynamically with `where()` clauses for subject, year, type; client-side title/description filter for keyword search |
| 6.2 | Build `SearchScreen.tsx` | Search bar (`Searchbar` from Paper) + FilterChips rows for subject, year, type + FlatList results |
| 6.3 | Combined filtering | Apply multiple filters simultaneously; debounce search input (300ms) |
| 6.4 | Clear All button | Resets all active filters and search text |
| 6.5 | Empty/no-results state | `EmptyState` when filters return 0 results |
| 6.6 | Firestore composite indexes | Document required indexes; create them in Firebase console (or via `firestore.indexes.json`) |

**Exit Criteria:** Can search by keyword. Can filter by subject, year, type independently or combined. Clear All resets everything.

**Dependencies:** Phase 5 complete (need feed data + PostCard).

---

## Phase 7 — Camera Capture & Image Editor (Days 13–15)

**Goal:** Let students capture physical notes via camera, edit them (rotate, crop, perspective, enhance, filters), and upload as image or PDF.

| # | Task | Details |
|---|---|---|
| 7.1 | Install capture/editor deps | `expo-camera`, `expo-image-picker`, `expo-image-manipulator`, `react-native-image-filter-kit`, `react-native-document-scanner-plugin`, `react-native-html-to-pdf`, ensure `react-native-gesture-handler`/`react-native-reanimated` configured |
| 7.2 | Upload source sheet | On Upload screen file pick → bottom sheet: Take Photo / Choose from Gallery / Browse Files |
| 7.3 | Camera screen | Full-screen camera with corner brackets overlay, flash toggle, camera flip, capture button; on capture → editor |
| 7.4 | Image editor screen | Toolbar: Rotate (90°/flip + fine slider), Crop (free, 1:1, 4:3, A4), Perspective correction (drag 4 corners + Auto Detect), Enhance (brightness/contrast/sharpness sliders + presets), Filters (B&W Sharp, Clean White, Warm Paper, Blueprint, Night); undo/redo |
| 7.5 | Upload format toggle | Toggle: Upload as Image (JPEG) or Upload as PDF (convert single/multi-page, show brief converting state) |
| 7.6 | Multi-page handling | Allow multiple captures → combine to single PDF when PDF selected |
| 7.7 | Pass back to Upload | Return processed file (URI, name, size) to Upload screen preview; reuse existing upload flow (Cloudinary + metadata) |

**Exit Criteria:** Capture/edit/export works end-to-end; edited file appears in Upload preview; can upload via existing Cloudinary flow as image or generated PDF.

**Dependencies:** Phase 4 (Upload flow + Cloudinary), Phase 2 (navigation shell).

---

## Phase 8 — Settings & Smart Feed Preferences (Days 16–17)

**Goal:** Add a Settings screen (via Profile) for profile edits, password change, profile photo update, and personalized feed preferences.

| # | Task | Details |
|---|---|---|
| 8.1 | Navigation entry | Gear icon on Profile header + "Edit Profile" shortcut button → Settings screen |
| 8.2 | Edit Profile section | Editable: Full Name, University, Department (sheet with common list + custom), Current Year (1st–PhD); email read-only; Change Password flow with current + new + strength indicator |
| 8.3 | Profile photo update | Tap avatar → camera or gallery (`expo-image-picker`) → optional crop/resize (`expo-image-manipulator`) → upload to Cloudinary → persist URL in user doc |
| 8.4 | Feed Preferences UI | Feed mode radios: Show Everything, My Department First (default), Custom. When Custom: select preferred subjects (chips + add custom), resource types (chips), preferred year. Department-first toggle shows current department and allows change. |
| 8.5 | Smart feed scoring | On Home load, fetch posts then score by recency + preference match (department, subjects, type, year) — reorder list, not a hard filter. Indicator bar on Home: "Showing {department/custom} resources first" + Edit link. |
| 8.6 | Notification toggles (future-ready) | Toggles for subject/department upload notifications (persisted; can wire to FCM later) |
| 8.7 | Display prefs | Appearance: System/Light/Dark; Compact Cards toggle. Persist in AsyncStorage + Firestore for sync. |

**Exit Criteria:** Users can edit profile fields, change password, update profile photo (Cloudinary), set feed preferences, and see Home feed re-ordered with an active preference indicator. Preferences persist across sessions.

**Dependencies:** Phase 3 (auth/user data), Phase 5 (feed), Phase 6 (filters/components), Phase 4 (Cloudinary uploads), AsyncStorage already installed.

---

## Phase 9 — Post Detail Screen (Days 18–19)

**Goal:** View full post metadata, preview PDF in-app, download, and share.

| # | Task | Details |
|---|---|---|
| 9.1 | Build `PostDetailScreen.tsx` | Full metadata display: title, description, subject chip, type chip, year, uploader name, upload date, download count |
| 9.2 | PDF preview | `react-native-pdf` loading from `post.cloudinaryUrl`; loading spinner while PDF renders |
| 9.3 | Download button | `expo-file-system.downloadAsync()` from Cloudinary URL → save to device cache → trigger `expo-sharing` |
| 9.4 | Share button | `Share.share({ url: post.cloudinaryUrl })` via React Native Share API |
| 9.5 | Download counter | `incrementDownload(postId)` in `postService.ts` using Firestore `increment(1)` |
| 9.6 | Error handling | PDF load error → show error message + "Open in Browser" fallback button (`Linking.openURL`) |
| 9.7 | Back navigation | Header back button |

**Exit Criteria:** Can view post details, preview PDF inline, download file to device, share link. Download count increments.

**Dependencies:** Phase 5 complete (need navigation from HomeScreen/SearchScreen).

---

## Phase 10 — Profile Screen (Day 20)

**Goal:** User profile display, own uploads list, edit name, logout.

| # | Task | Details |
|---|---|---|
| 10.1 | Add `getUserPosts(uid)` to `postService.ts` | Firestore query: `where('uploadedBy', '==', uid)`, `orderBy('timestamp', 'desc')` |
| 10.2 | Build `ProfileScreen.tsx` | Header card: name, email, university, department, total uploads. Below: FlatList of user's own posts (PostCard) |
| 10.3 | Edit display name | Inline `TextInput` toggle → save to Firestore via `userService.updateUserName()` |
| 10.4 | Logout | `Alert.alert` confirmation → `authService.signOut()` → navigate to AuthStack |

**Exit Criteria:** Profile shows correct user data. Own uploads listed. Name editable. Logout works.

**Dependencies:** Phase 3 (auth), Phase 5 (PostCard component).

---

## Phase 11 — Testing & Polish (Days 21–22)

**Goal:** End-to-end testing, error state coverage, UI polish, TypeScript strictness.

| Task | Details |
|---|---|
| Test full flow on Android (Expo Go) | Signup → Upload → Camera/Editor → Feed → Search → Detail → Download → Profile → Settings → Logout |
| Test on iOS (Expo Go) | Same flow |
| Airplane mode testing | Verify all error states render correctly (Snackbars, retry buttons) |
| Large file test | Upload 15MB+ PDF on slow network; verify progress UI and timeout handling |
| Small/large screen test | iPhone SE + tablet layout check |
| TypeScript strict check | `npx tsc --noEmit` — fix all errors |
| Light/Dark mode | Verify Paper theme applies correctly in both modes |
| App icon + splash | Add branded `assets/icon.png` (1024×1024) and `assets/splash.png` |
| Firestore security rules | Apply production rules from PRD §10.6 and test with unauthenticated requests |

**Exit Criteria:** All screens work on Android + iOS. No TS errors. Error states covered. Branding applied.

---

## Phase 12 — Build & Release (Days 23–24)

| Task | Details |
|---|---|
| Install EAS CLI | `npm install -g eas-cli` |
| Configure EAS | `eas build:configure` |
| Preview build (Android) | `eas build -p android --profile preview` → test APK on device |
| Production build (Android) | `eas build -p android --profile production` → AAB for Play Store |
| Play Store listing | Description, screenshots, privacy policy, data safety form |
| Submit to internal testing | Upload AAB to Play Store internal track |
| Set up OTA updates | `eas update --channel production` for future patches |

---

## Dependency Graph

```
Phase 1 (Setup)
    └── Phase 2 (Navigation + Components)
            └── Phase 3 (Auth)
                    └── Phase 4 (Upload)
                            └── Phase 5 (Home Feed)
                                    └── Phase 6 (Search & Filter)
                                            └── Phase 7 (Camera & Editor)
                                                    └── Phase 8 (Settings & Smart Feed)
                                                            └── Phase 9 (Post Detail)
                                                                    └── Phase 10 (Profile)
                                                                            └── Phase 11 (Testing & Polish)
                                                                                    └── Phase 12 (Build & Release)
```

---

## Key Architecture Decisions

| Decision | Rationale |
|---|---|
| **Cloudinary over Firebase Storage** | Global CDN (150+ PoPs), on-the-fly PDF transforms, 25GB free bandwidth, built-in asset tagging |
| **Zustand over Redux/Context** | Minimal boilerplate, no providers needed, simple API for a focused app |
| **Service/Hook/Screen separation** | Services handle external APIs (Firebase, Cloudinary). Hooks compose services + state. Screens only render UI. Clean testability. |
| **Client-side keyword search** | Firestore doesn't support full-text search. Filter by subject/year/type server-side, then filter titles client-side. For scale, migrate to Algolia/Typesense. |
| **Unsigned Cloudinary preset for MVP** | Simplifies upload flow (no backend needed). For production, switch to signed presets or add a Cloud Function to sign uploads. |

---

## File Creation Order (for AI-assisted development)

This is the recommended sequence for building files to minimize forward references:

1. `src/types/index.ts`
2. `src/constants/colors.ts` + `src/constants/subjects.ts`
3. `src/config/firebase.ts` + `src/config/cloudinary.ts`
4. `src/services/authService.ts` → `src/services/userService.ts` → `src/services/cloudinaryService.ts` → `src/services/postService.ts`
5. `src/store/authStore.ts` → `src/store/feedStore.ts`
6. `src/hooks/useAuth.ts` → `src/hooks/usePosts.ts` → `src/hooks/useUpload.ts`
7. `src/components/PostCard.tsx` → `EmptyState.tsx` → `LoadingSkeleton.tsx` → `FilterChips.tsx`
8. `src/navigation/AuthStack.tsx` → `MainTabs.tsx` → `RootNavigator.tsx`
9. Screens: `SplashScreen` → `LoginScreen` → `SignupScreen` → `UploadScreen` → `HomeScreen` → `SearchScreen` → `PostDetailScreen` → `ProfileScreen`
10. `App.tsx` (root with providers + navigator)
