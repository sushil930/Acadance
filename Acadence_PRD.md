# Acadence
## *All Your Academic Resources. One Place.*
### Product Requirements Document — v1.0

---

> **App Name:** Acadence
> **Tagline:** All Your Academic Resources. One Place.
> **Version:** 1.0 | **Status:** Draft | **Date:** 2025
> **Platform:** Android + iOS | **Language:** TypeScript

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Project Overview](#2-project-overview)
3. [Goals & Objectives](#3-goals--objectives)
4. [Technology Stack](#4-technology-stack)
5. [Data Models](#5-data-models)
6. [Feature Specifications](#6-feature-specifications)
7. [Navigation & Screen Flow](#7-navigation--screen-flow)
8. [UI / UX Design Guidelines](#8-ui--ux-design-guidelines)
9. [Project Folder Structure](#9-project-folder-structure)
10. [Firebase & Cloudinary Configuration](#10-firebase--cloudinary-configuration)
11. [Quick Start Guide](#11-quick-start-guide)
12. [Master AI Development Prompt](#12-master-ai-development-prompt)
13. [Complete Development Todo List](#13-complete-development-todo-list)
14. [Risks & Mitigation](#14-risks--mitigation)
15. [Estimated Timeline](#15-estimated-timeline)

---

## 1. Executive Summary

**Acadence** is a cross-platform mobile application built with React Native and Expo, purpose-built to help university students discover, upload, and share academic resources — including Past Year Question papers (PYQs), lecture notes, research papers, and other study materials.

The problem Acadence solves is real and urgent: academic resources are scattered across WhatsApp groups, random Google Drive links, and email threads. Students waste hours hunting for the right PYQ or notes before exams. Acadence centralizes everything into one clean, searchable, and organized platform — accessible on both Android and iOS from a single codebase.

**Core differentiators:**

- **Fast file delivery** via Cloudinary CDN — PDFs load instantly anywhere in the world
- **Smart filters** by subject, year, and resource type
- **Community-driven** — students help students
- **One codebase** — Android + iOS from a single React Native + Expo project

---

## 2. Project Overview

| Field | Details |
|---|---|
| **App Name** | Acadence |
| **Tagline** | All Your Academic Resources. One Place. |
| **Package / Bundle ID** | com.acadence.app |
| **Platform** | Android + iOS |
| **Language** | TypeScript |
| **Framework** | React Native + Expo SDK 50+ |
| **IDE** | VS Code |
| **Architecture** | Component + Custom Hooks + Service/Repository pattern |
| **State Management** | Zustand (global) + useState (local) |
| **Auth & Database** | Firebase (Auth + Firestore) |
| **File Storage & CDN** | Cloudinary |
| **Navigation** | React Navigation v6 |
| **UI Library** | React Native Paper (Material Design 3) |
| **Target Users** | University students and faculty |
| **Build Tool** | EAS Build (Expo Application Services) |

---

## 3. Goals & Objectives

### 3.1 Primary Goals

- Provide a single centralized hub for all university academic resources
- Enable students to upload and share study materials (PDF, DOC) with fast Cloudinary-powered delivery
- Make resources instantly discoverable through keyword search and smart filters
- Build a trusted, community-verified academic platform

### 3.2 Success Metrics

| Metric | Target (Month 3) | Target (Month 6) |
|---|---|---|
| Registered Users | 500+ | 2,000+ |
| Uploaded Resources | 1,000+ | 5,000+ |
| Daily Active Users | 100+ | 400+ |
| Avg. Session Duration | 3 min | 5 min |
| File Download Rate | 60% | 75% |
| Avg. File Load Time (Cloudinary CDN) | < 2s | < 1.5s |

---

## 4. Technology Stack

### 4.1 Full Stack Table

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| Runtime | Node.js | 18+ | JavaScript runtime |
| Framework | React Native | 0.73+ | Cross-platform mobile UI |
| Expo SDK | Expo | 50+ | Native APIs, build tools, dev server |
| Language | TypeScript | 5.x | Type-safe JavaScript |
| UI Library | React Native Paper | 5.x | Material Design 3 components |
| Navigation | React Navigation | 6.x | Screen routing & tab navigation |
| State | Zustand | 4.x | Lightweight global state |
| Auth | Firebase Auth | 10.x | Email/password authentication |
| Database | Cloud Firestore | 10.x | Post metadata & user profiles |
| File Storage | Cloudinary | Latest | PDF/DOC hosting + CDN delivery |
| Cloudinary SDK | cloudinary-react-native | Latest | Upload files directly from device |
| File Picker | expo-document-picker | SDK 50 | Pick PDF/DOC files from device |
| File System | expo-file-system | SDK 50 | Read/write files locally |
| Sharing | expo-sharing | SDK 50 | Share files via OS share sheet |
| PDF Viewer | react-native-pdf | 6.x | Render PDFs in-app |
| Images | expo-image | SDK 50 | Optimized image loading |
| Notifications | expo-notifications | SDK 50 | Push notifications (future) |
| Async Storage | @react-native-async-storage/async-storage | Latest | Persist auth session |

### 4.2 Why Cloudinary Over Firebase Storage

| Feature | Firebase Storage | Cloudinary |
|---|---|---|
| CDN Delivery | Limited (regional) | Global CDN (150+ PoPs) |
| PDF Transformation | None | Resize, compress, convert on-the-fly |
| Free Tier | 5GB storage, 1GB/day download | 25GB storage, 25GB bandwidth/month |
| Upload from Client | Yes | Yes (with signed upload preset) |
| Direct URL Sharing | Yes | Yes (clean, permanent URLs) |
| Search by Tags | No | Yes (built-in asset tagging) |
| Analytics | No | Upload & bandwidth stats |

---

## 5. Data Models

### 5.1 User Interface

```typescript
// Firestore path: /users/{uid}
interface User {
  uid: string;
  name: string;
  email: string;
  university: string;
  department: string;
  createdAt: number;       // epoch ms
  totalUploads: number;
}
```

### 5.2 Post Interface

```typescript
// Firestore path: /posts/{postId}
interface Post {
  id: string;
  title: string;
  description: string;
  subject: string;
  year: string;            // e.g. "2023", "2024"
  type: 'PYQ' | 'Notes' | 'Research Paper' | 'Other';

  // Cloudinary fields
  cloudinaryPublicId: string;  // e.g. "acadence/uid/filename"
  cloudinaryUrl: string;       // Cloudinary secure delivery URL
  cloudinaryFormat: string;    // "pdf", "docx", etc.

  fileName: string;
  fileSize: string;            // e.g. "2.3 MB"

  uploadedBy: string;          // user uid
  uploaderName: string;
  timestamp: number;           // epoch ms
  downloadCount: number;
  bookmarkCount: number;
}
```

### 5.3 Storage Structure

| Location | Path | Purpose |
|---|---|---|
| Firestore | `/users/{uid}` | User profile document |
| Firestore | `/posts/{postId}` | Post metadata document |
| Cloudinary | `acadence/{uid}/{timestamp}_{fileName}` | Uploaded files (PDFs, DOCs) |

---

## 6. Feature Specifications

### 6.1 Authentication

> **Priority:** HIGH | **Phase:** 1

| Sub-Feature | Description | Priority |
|---|---|---|
| Email/Password Signup | Register with name, email, university, department, password | High |
| Email/Password Login | Login with email and password via Firebase Auth | High |
| Session Persistence | AsyncStorage keeps session active across restarts | High |
| Logout | Clear Firebase session and navigate to LoginScreen | High |
| University Email Gate | Optionally restrict signup to @university.edu domain | Medium |
| Form Validation | Empty fields, email format, password >= 8 characters | High |
| Password Reset | Send reset link via Firebase Auth sendPasswordResetEmail() | Low |

---

### 6.2 Home Feed

> **Priority:** HIGH | **Phase:** 2

| Sub-Feature | Description | Priority |
|---|---|---|
| Post List | FlatList of posts ordered by timestamp descending | High |
| Post Card | Shows title, subject badge, type badge, uploader name, date | High |
| Pagination | Load 10 posts at a time using Firestore startAfter() | High |
| Pull to Refresh | RefreshControl on FlatList to reload latest posts | Medium |
| Loading Skeleton | Animated placeholder cards while data loads | Medium |
| Empty State | Friendly icon + message when no posts exist | Medium |
| Tap to Detail | Navigate to PostDetailScreen on card press | High |

---

### 6.3 Upload Feature

> **Priority:** HIGH | **Phase:** 3

| Sub-Feature | Description | Priority |
|---|---|---|
| Title Field | TextInput for resource title (required) | High |
| Description Field | Multiline TextInput for description (optional) | Medium |
| Subject Picker | Modal with FlatList of predefined university subjects | High |
| Year Picker | Picker for academic year (2020 – 2025) | High |
| Type Picker | Picker: PYQ / Notes / Research Paper / Other | High |
| File Picker | expo-document-picker to select PDF or DOC files | High |
| File Preview | Show selected fileName and fileSize before upload | Medium |
| Cloudinary Upload | Upload file to Cloudinary using signed upload preset | High |
| Firestore Save | Save Post doc with Cloudinary URL to Firestore on success | High |
| Upload Progress | ActivityIndicator + progress percentage during upload | High |
| Success Feedback | Snackbar confirmation and form reset on success | High |
| Error Handling | Clear, descriptive Snackbar messages for all failure cases | High |

**Cloudinary Upload Flow:**
```
User picks file
     ↓
Get signed upload preset from backend (or use unsigned preset for MVP)
     ↓
Upload file to Cloudinary via REST API: POST https://api.cloudinary.com/v1_1/{cloud_name}/raw/upload
     ↓
Receive { secure_url, public_id, format, bytes } in response
     ↓
Save Post document to Firestore with cloudinaryUrl + cloudinaryPublicId
     ↓
Show success feedback to user
```

---

### 6.4 Search & Filter

> **Priority:** HIGH | **Phase:** 4

| Sub-Feature | Description | Priority |
|---|---|---|
| Keyword Search | TextInput that filters posts by title and description | High |
| Subject Filter | Horizontal chip row to filter by subject | High |
| Year Filter | Horizontal chip row to filter by academic year | High |
| Type Filter | Horizontal chip row to filter by resource type | High |
| Combined Filters | Apply multiple filters simultaneously via Firestore query | High |
| No Results State | EmptyState component when no posts match filters | Medium |
| Clear All | Single button to reset all filters and search input | Medium |

---

### 6.5 Post Detail Screen

> **Priority:** HIGH | **Phase:** 5

| Sub-Feature | Description | Priority |
|---|---|---|
| Full Post Info | Title, description, subject, year, type, uploader, date | High |
| PDF Preview | Render PDF from Cloudinary URL using react-native-pdf | High |
| Download Button | Download file via expo-file-system from Cloudinary URL | High |
| Share Button | Share Cloudinary URL via expo-sharing or React Native Share | Medium |
| Download Counter | Increment Firestore downloadCount on each download | Medium |
| Bookmark Button | Save post to user's bookmarks subcollection in Firestore | Low |
| Back Navigation | Header back button to return to previous screen | High |

---

### 6.6 Profile Screen

> **Priority:** MEDIUM | **Phase:** 6

| Sub-Feature | Description | Priority |
|---|---|---|
| User Info Display | Name, email, university, department | High |
| My Uploads | FlatList of all posts uploaded by the current user | High |
| Edit Display Name | Inline editing of name saved to Firestore | Medium |
| Upload Stats | Total uploads count | Low |
| Logout | Sign out with Alert.alert confirmation dialog | High |

---

## 7. Navigation & Screen Flow

### 7.1 Navigation Graph

```
App Launch
    ↓
SplashScreen
    ↓ onAuthStateChanged
    ├── Logged In  → MainTabs
    └── Logged Out → AuthStack
                        ├── LoginScreen
                        └── SignupScreen

MainTabs (Bottom Tab Navigator)
    ├── HomeScreen         (tab: Home)
    ├── SearchScreen       (tab: Search)
    ├── UploadScreen       (tab: Upload)
    └── ProfileScreen      (tab: Profile)

PostDetailScreen  ← modal navigated from HomeScreen or SearchScreen
```

### 7.2 Navigator Structure

| Navigator | Type | Screens |
|---|---|---|
| RootNavigator | Stack | SplashScreen, AuthStack, MainTabs, PostDetailScreen |
| AuthStack | Stack | LoginScreen, SignupScreen |
| MainTabs | Bottom Tabs | HomeScreen, SearchScreen, UploadScreen, ProfileScreen |

### 7.3 Bottom Tab Configuration

| Tab | Icon | Screen |
|---|---|---|
| Home | `home` | HomeScreen |
| Search | `magnify` | SearchScreen |
| Upload | `plus-circle` (amber, highlighted) | UploadScreen |
| Profile | `account` | ProfileScreen |

---

## 8. UI / UX Design Guidelines

### 8.1 Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#1565C0` | Buttons, headers, primary actions |
| Secondary | `#FFB300` | Upload tab, badges, accents |
| Background | `#FAFAFA` | Screen backgrounds |
| Surface | `#FFFFFF` | Cards, dialogs, sheets |
| Error | `#C62828` | Errors and alerts |
| On Primary | `#FFFFFF` | Text on primary color |
| Text Primary | `#212121` | Main body text |
| Text Secondary | `#757575` | Subtitles, captions, metadata |

### 8.2 Typography

| Style | Size | Weight | Usage |
|---|---|---|---|
| DisplayLarge | 57sp | Regular | App name on splash/onboarding |
| HeadlineMedium | 28sp | Bold | Screen titles |
| TitleLarge | 22sp | SemiBold | Post card titles |
| BodyMedium | 14sp | Regular | Descriptions, body text |
| LabelSmall | 11sp | Medium | Badges, chips, captions |

### 8.3 Component Standards

- All cards use **12dp corner radius** with **2dp elevation**
- Buttons use `Button` from React Native Paper (`mode="contained"` or `mode="outlined"`)
- Form inputs use `TextInput` from React Native Paper (outlined mode)
- Filters use `Chip` from React Native Paper in a horizontal `ScrollView`
- Loading: `ActivityIndicator` centered with a descriptive text label beneath
- Errors and success: `Snackbar` from React Native Paper (bottom of screen)
- All screens support **Light Mode and Dark Mode** via React Native Paper theming
- Subject and type badges use colored `Chip` components on post cards

### 8.4 Post Card Design

```
┌─────────────────────────────────────────┐
│  [PYQ]  [Mathematics]         2024      │
│                                         │
│  Engineering Mathematics PYQ - Sem 5    │
│  Covers all 5 units with solutions...   │
│                                         │
│  📤 Rahul Sharma    ⬇ 142 downloads    │
└─────────────────────────────────────────┘
```

---

## 9. Project Folder Structure

```
Acadence/
├── app.json                    → Expo config (name, icon, splash, permissions)
├── App.tsx                     → Root component, NavigationContainer
├── babel.config.js
├── tsconfig.json               → TypeScript strict mode enabled
├── .env                        → CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET
│
├── src/
│   ├── config/
│   │   ├── firebase.ts         → Firebase init (auth, db)
│   │   └── cloudinary.ts       → Cloudinary config (cloud name, upload preset)
│   │
│   ├── types/
│   │   └── index.ts            → User, Post TypeScript interfaces
│   │
│   ├── store/
│   │   ├── authStore.ts        → Zustand: current user state
│   │   └── feedStore.ts        → Zustand: posts list, loading, pagination cursor
│   │
│   ├── services/
│   │   ├── authService.ts      → Firebase Auth: signUp, signIn, signOut, resetPassword
│   │   ├── postService.ts      → Firestore CRUD: createPost, getPosts, searchPosts, incrementDownload
│   │   ├── userService.ts      → Firestore: getUserProfile, updateUserName
│   │   └── cloudinaryService.ts→ Cloudinary: uploadFile(uri) → { url, publicId }
│   │
│   ├── hooks/
│   │   ├── useAuth.ts          → Auth state + actions (wraps authService + authStore)
│   │   ├── usePosts.ts         → Feed fetching, pagination, refresh
│   │   └── useUpload.ts        → File pick + Cloudinary upload + Firestore save flow
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx   → Auth gate + root stack
│   │   ├── AuthStack.tsx       → Login / Signup stack
│   │   └── MainTabs.tsx        → Bottom tab navigator
│   │
│   ├── screens/
│   │   ├── SplashScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── SignupScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── UploadScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── PostDetailScreen.tsx
│   │   └── ProfileScreen.tsx
│   │
│   └── components/
│       ├── PostCard.tsx         → Reusable post card component
│       ├── FilterChips.tsx      → Subject / year / type filter chips row
│       ├── LoadingSkeleton.tsx  → Animated placeholder cards
│       └── EmptyState.tsx       → No-content placeholder with icon + message
│
└── assets/
    ├── icon.png                 → App icon (1024×1024)
    └── splash.png               → Splash screen image
```

---

## 10. Firebase & Cloudinary Configuration

### 10.1 Firebase Init (`src/config/firebase.ts`)

```typescript
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
```

### 10.2 Cloudinary Config (`src/config/cloudinary.ts`)

```typescript
export const CLOUDINARY_CONFIG = {
  cloudName: process.env.EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME!,
  uploadPreset: process.env.EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET!, // unsigned preset
  folder: 'acadence',
};

export const getCloudinaryUploadUrl = () =>
  `https://api.cloudinary.com/v1_1/${CLOUDINARY_CONFIG.cloudName}/raw/upload`;
```

### 10.3 Cloudinary Upload Service (`src/services/cloudinaryService.ts`)

```typescript
import * as FileSystem from 'expo-file-system';
import { CLOUDINARY_CONFIG, getCloudinaryUploadUrl } from '../config/cloudinary';

interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  format: string;
  bytes: number;
}

export async function uploadToCloudinary(
  fileUri: string,
  fileName: string,
  uid: string,
  onProgress?: (progress: number) => void
): Promise<CloudinaryUploadResult> {
  const uploadUrl = getCloudinaryUploadUrl();

  const formData = new FormData();
  formData.append('file', {
    uri: fileUri,
    name: fileName,
    type: 'application/pdf',
  } as any);
  formData.append('upload_preset', CLOUDINARY_CONFIG.uploadPreset);
  formData.append('folder', `${CLOUDINARY_CONFIG.folder}/${uid}`);
  formData.append('public_id', `${Date.now()}_${fileName.replace(/\.[^/.]+$/, '')}`);

  const response = await fetch(uploadUrl, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Cloudinary upload failed: ${response.statusText}`);
  }

  const data = await response.json();

  return {
    url: data.secure_url,
    publicId: data.public_id,
    format: data.format,
    bytes: data.bytes,
  };
}
```

### 10.4 Environment Variables (`.env`)

```bash
EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
EXPO_PUBLIC_FIREBASE_SENDER_ID=your_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=your_app_id

EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET=acadence_unsigned
```

### 10.5 Cloudinary Setup Steps

1. Go to [cloudinary.com](https://cloudinary.com) and create a free account
2. Navigate to **Settings → Upload → Upload Presets**
3. Click **Add upload preset**, set signing mode to **Unsigned**
4. Set folder to `acadence`, allowed formats to `pdf,doc,docx`
5. Set max file size to `20971520` (20MB)
6. Copy the **Preset Name** → use as `CLOUDINARY_UPLOAD_PRESET` in `.env`
7. Copy your **Cloud Name** from the dashboard → use as `CLOUDINARY_CLOUD_NAME` in `.env`

### 10.6 Firestore Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }
    match /posts/{postId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == resource.data.uploadedBy
                    || request.resource.data.diff(resource.data).affectedKeys()
                       .hasOnly(['downloadCount', 'bookmarkCount']);
      allow delete: if request.auth.uid == resource.data.uploadedBy;
    }
  }
}
```

---

## 11. Quick Start Guide

### Step 1 — Install & Create Project

```bash
# Install Expo CLI
npm install -g expo-cli

# Create the project
npx create-expo-app Acadence --template blank-typescript

# Navigate into project
cd Acadence
```

### Step 2 — Install All Dependencies

```bash
# Navigation
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npx expo install react-native-screens react-native-safe-area-context

# UI
npm install react-native-paper react-native-vector-icons

# Firebase (Auth + Firestore only)
npm install firebase

# State
npm install zustand

# Expo native packages
npx expo install expo-document-picker
npx expo install expo-file-system
npx expo install expo-sharing
npx expo install expo-image
npx expo install @react-native-async-storage/async-storage

# PDF Viewer
npm install react-native-pdf react-native-blob-util
```

### Step 3 — Set Up Firebase

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project named **Acadence**
3. Enable **Authentication** → Email/Password
4. Create **Firestore Database** (start in test mode)
5. Add a **Web App**, copy the `firebaseConfig` into `src/config/firebase.ts`
6. Apply security rules from Section 10.6

### Step 4 — Set Up Cloudinary

Follow the steps in Section 10.5 to create your free account and unsigned upload preset.

### Step 5 — Configure Environment

Create a `.env` file in the root of the project and fill in all values from Section 10.4.

### Step 6 — Start Development

```bash
npx expo start
# Scan QR code with Expo Go app on your phone
# Press 'a' for Android emulator
# Press 'i' for iOS simulator
```

---

## 12. Master AI Development Prompt

> Copy and paste this prompt at the start of every AI coding session (Claude, Cursor, GitHub Copilot, etc.)

```
You are an expert React Native developer. Help me build a university
resource-sharing app called Acadence with the tagline
"All Your Academic Resources. One Place."

TECH STACK:
  - Framework:   React Native + Expo SDK 50+
  - Language:    TypeScript (strict mode)
  - UI:          React Native Paper (Material Design 3)
  - Navigation:  React Navigation v6 (Stack + Bottom Tabs)
  - State:       Zustand (global) + useState (local)
  - Auth + DB:   Firebase (Auth + Firestore — NO Firebase Storage)
  - File CDN:    Cloudinary (upload files, serve via CDN URL)
  - File Pick:   expo-document-picker
  - PDF View:    react-native-pdf (loads from Cloudinary URL)
  - Package:     com.acadence.app

SCREENS:
  SplashScreen, LoginScreen, SignupScreen, HomeScreen (FlatList feed),
  UploadScreen, SearchScreen, PostDetailScreen, ProfileScreen

TYPESCRIPT INTERFACES:
  User {
    uid, name, email, university, department,
    createdAt: number, totalUploads: number
  }
  Post {
    id, title, description, subject, year,
    type: 'PYQ' | 'Notes' | 'Research Paper' | 'Other',
    cloudinaryPublicId, cloudinaryUrl, cloudinaryFormat,
    fileName, fileSize, uploadedBy, uploaderName,
    timestamp: number, downloadCount: number, bookmarkCount: number
  }

CLOUDINARY UPLOAD FLOW:
  1. User picks file via expo-document-picker
  2. POST file to https://api.cloudinary.com/v1_1/{cloud_name}/raw/upload
     with upload_preset and folder = "acadence/{uid}"
  3. Save returned { secure_url, public_id } to Firestore Post document
  4. react-native-pdf loads PDF directly from cloudinaryUrl

ARCHITECTURE RULES:
  - All Firebase logic in src/services/authService.ts and postService.ts
  - All Cloudinary logic in src/services/cloudinaryService.ts
  - All global state in src/store/ using Zustand
  - Business logic in src/hooks/ as custom hooks
  - Screens only render UI and call hooks

CODE STANDARDS:
  1. TypeScript strict mode — no 'any' types
  2. Full try/catch error handling on all async operations
  3. Loading states for all async UI interactions
  4. Comments explaining all non-obvious logic
  5. Functional components + hooks only
  6. StyleSheet.create() for all styles

When I ask for a specific screen or feature, generate complete,
production-ready TypeScript code. Ask before making assumptions.
```

---

## 13. Complete Development Todo List

### Phase 1 — Project Setup & Services Configuration

| # | Task | Priority | Status |
|---|---|---|---|
| 1 | Install Node.js 18+ and VS Code | High | To Do |
| 2 | Install Expo CLI globally: `npm install -g expo-cli` | High | To Do |
| 3 | Create project: `npx create-expo-app Acadence --template blank-typescript` | High | To Do |
| 4 | Create Firebase project named "Acadence" at console.firebase.google.com | High | To Do |
| 5 | Enable Firebase Authentication with Email/Password provider | High | To Do |
| 6 | Create Firestore Database in Firebase console | High | To Do |
| 7 | Create Cloudinary account at cloudinary.com | High | To Do |
| 8 | Create unsigned upload preset "acadence_unsigned" in Cloudinary dashboard | High | To Do |
| 9 | Set allowed formats in Cloudinary preset: pdf, doc, docx; max 20MB | High | To Do |
| 10 | Create `.env` file with all Firebase + Cloudinary environment variables | High | To Do |
| 11 | Install all npm and Expo dependencies (see Section 11, Step 2) | High | To Do |
| 12 | Create full `src/` folder structure (config, types, store, services, hooks, navigation, screens, components) | High | To Do |
| 13 | Create `src/config/firebase.ts` with Auth + Firestore init | High | To Do |
| 14 | Create `src/config/cloudinary.ts` with cloud name + upload preset | High | To Do |
| 15 | Apply Firestore security rules from Section 10.6 | High | To Do |

---

### Phase 2 — Theme & Navigation Scaffold

| # | Task | Priority | Status |
|---|---|---|---|
| 16 | Configure `app.json` (name: Acadence, package: com.acadence.app, icon, splash) | High | To Do |
| 17 | Define color constants in `src/constants/colors.ts` (primary #1565C0, amber #FFB300) | Medium | To Do |
| 18 | Set up React Native Paper Provider with custom MD3 theme in `App.tsx` | High | To Do |
| 19 | Create `RootNavigator.tsx` with Firebase `onAuthStateChanged` auth gate | High | To Do |
| 20 | Create `AuthStack.tsx` — Stack Navigator: LoginScreen, SignupScreen | High | To Do |
| 21 | Create `MainTabs.tsx` — Bottom Tab Navigator: Home, Search, Upload, Profile | High | To Do |
| 22 | Style Upload tab with amber highlight to make it stand out | Medium | To Do |
| 23 | Create reusable `PostCard.tsx` component with subject/type badges | High | To Do |
| 24 | Create `EmptyState.tsx` component with icon + message props | Medium | To Do |
| 25 | Create `LoadingSkeleton.tsx` animated placeholder cards | Medium | To Do |
| 26 | Create `FilterChips.tsx` with horizontal ScrollView of chip rows | High | To Do |

---

### Phase 3 — Authentication

| # | Task | Priority | Status |
|---|---|---|---|
| 27 | Create `src/services/authService.ts` with signUp, signIn, signOut, resetPassword | High | To Do |
| 28 | Create `src/store/authStore.ts` with Zustand (user state, setUser, clearUser) | High | To Do |
| 29 | Create `src/hooks/useAuth.ts` wrapping authService + authStore | High | To Do |
| 30 | On signUp: save User document to Firestore `/users/{uid}` | High | To Do |
| 31 | Build `LoginScreen.tsx` — email, password fields, login button, link to signup | High | To Do |
| 32 | Build `SignupScreen.tsx` — name, email, university, department, password fields | High | To Do |
| 33 | Add form validation to both screens (empty check, email regex, password >= 8) | High | To Do |
| 34 | Build `SplashScreen.tsx` that waits for `onAuthStateChanged` and redirects | High | To Do |
| 35 | Test full auth flow: signup → auto-save to Firestore → login → persist → logout | High | To Do |

---

### Phase 4 — Upload Feature (Cloudinary)

| # | Task | Priority | Status |
|---|---|---|---|
| 36 | Create `src/services/cloudinaryService.ts` with `uploadToCloudinary(uri, fileName, uid)` | High | To Do |
| 37 | Create `src/services/postService.ts` with `createPost(post: Omit<Post, 'id'>)` | High | To Do |
| 38 | Create `src/hooks/useUpload.ts` with upload state (idle/loading/success/error) | High | To Do |
| 39 | Build `UploadScreen.tsx` UI with all form fields (title, description, subject, year, type) | High | To Do |
| 40 | Add subject dropdown using Modal + FlatList of predefined subjects | High | To Do |
| 41 | Add year picker (2020 – 2025) | High | To Do |
| 42 | Add type picker (PYQ / Notes / Research Paper / Other) | High | To Do |
| 43 | Implement file picker using `expo-document-picker` (filter: PDF and DOC only) | High | To Do |
| 44 | Show selected fileName and formatted fileSize below the pick button | Medium | To Do |
| 45 | On submit: upload file to Cloudinary → receive `{ url, publicId }` → save Post to Firestore | High | To Do |
| 46 | Show ActivityIndicator with progress text during Cloudinary upload | High | To Do |
| 47 | Show Snackbar success and reset form on completion | Medium | To Do |
| 48 | Handle all error scenarios with descriptive Snackbar messages | High | To Do |
| 49 | Test upload with a large PDF (15MB+) and verify the Cloudinary URL is accessible | High | To Do |

---

### Phase 5 — Home Feed

| # | Task | Priority | Status |
|---|---|---|---|
| 50 | Add `getPosts(lastDoc?)` with Firestore pagination to `postService.ts` | High | To Do |
| 51 | Create `src/store/feedStore.ts` with Zustand (posts[], loading, lastDoc) | High | To Do |
| 52 | Create `src/hooks/usePosts.ts` with loadInitial(), loadMore(), refresh() | High | To Do |
| 53 | Build `HomeScreen.tsx` with FlatList rendering PostCard components | High | To Do |
| 54 | Add RefreshControl for pull-to-refresh | Medium | To Do |
| 55 | Add `onEndReached` handler to load 10 more posts on scroll | High | To Do |
| 56 | Show LoadingSkeleton while first batch is loading | Medium | To Do |
| 57 | Show EmptyState when Firestore returns 0 posts | Medium | To Do |
| 58 | Navigate to PostDetailScreen on PostCard press, passing the post object | High | To Do |

---

### Phase 6 — Search & Filter

| # | Task | Priority | Status |
|---|---|---|---|
| 59 | Add `searchPosts(query, filters)` function to `postService.ts` | High | To Do |
| 60 | Build `SearchScreen.tsx` with TextInput search bar at top | High | To Do |
| 61 | Wire subject, year, and type FilterChips to Firestore query | High | To Do |
| 62 | Show filtered results in FlatList with PostCard components | High | To Do |
| 63 | Show EmptyState when no posts match active filters | Medium | To Do |
| 64 | Add Clear All button to reset all filters and search text | Medium | To Do |
| 65 | Create required Firestore composite indexes in Firebase console | High | To Do |

---

### Phase 7 — Post Detail Screen

| # | Task | Priority | Status |
|---|---|---|---|
| 66 | Build `PostDetailScreen.tsx` showing full post metadata | High | To Do |
| 67 | Load and render PDF from `post.cloudinaryUrl` using react-native-pdf | High | To Do |
| 68 | Add Download button: download file via `expo-file-system` from Cloudinary URL | High | To Do |
| 69 | Trigger `expo-sharing` after download to let user open/save the file | High | To Do |
| 70 | Call `incrementDownload(postId)` in postService after successful download | Medium | To Do |
| 71 | Add Share button: share `cloudinaryUrl` via React Native Share API | Medium | To Do |
| 72 | Handle PDF loading spinner and error state (error message + retry button) | High | To Do |

---

### Phase 8 — Profile Screen

| # | Task | Priority | Status |
|---|---|---|---|
| 73 | Create `src/services/userService.ts` with `getUserProfile()` and `updateUserName()` | High | To Do |
| 74 | Build `ProfileScreen.tsx` showing name, email, university, department | High | To Do |
| 75 | Show FlatList of user's uploaded posts via `getUserPosts(uid)` | High | To Do |
| 76 | Add inline edit for display name, save to Firestore on confirm | Medium | To Do |
| 77 | Show total upload count stat | Low | To Do |
| 78 | Add Logout button with `Alert.alert` confirmation dialog | High | To Do |

---

### Phase 9 — Testing & Polish

| # | Task | Priority | Status |
|---|---|---|---|
| 79 | Test all screens on Android physical device via Expo Go | High | To Do |
| 80 | Test all screens on iOS physical device via Expo Go | Medium | To Do |
| 81 | Test upload flow with large PDF (15MB+) on slow network | High | To Do |
| 82 | Test entire app with airplane mode — verify all error states show correctly | High | To Do |
| 83 | Design and add app icon (1024×1024 PNG) — use Acadence branding | Medium | To Do |
| 84 | Design and add splash screen with Acadence logo + tagline | Medium | To Do |
| 85 | Review and tighten Firestore security rules | High | To Do |
| 86 | Test UI on small screen (iPhone SE) and large screen (tablet) | Medium | To Do |
| 87 | Run TypeScript strict check: `npx tsc --noEmit` | Medium | To Do |
| 88 | Fix all TypeScript and ESLint warnings | Low | To Do |

---

### Phase 10 — Build & Release

| # | Task | Priority | Status |
|---|---|---|---|
| 89 | Install EAS CLI: `npm install -g eas-cli` | High | Backlog |
| 90 | Login to Expo account: `eas login` | High | Backlog |
| 91 | Configure EAS Build: `eas build:configure` | High | Backlog |
| 92 | Build Android APK for testing: `eas build -p android --profile preview` | High | Backlog |
| 93 | Build Android AAB for Play Store: `eas build -p android --profile production` | High | Backlog |
| 94 | Create Google Play Developer account ($25 one-time fee) | Medium | Backlog |
| 95 | Complete Play Store listing: description, screenshots, privacy policy | Medium | Backlog |
| 96 | Submit first release to Play Store internal testing track | High | Backlog |
| 97 | Set up EAS Update for OTA patches: `eas update --channel production` | Medium | Backlog |

---

### Phase 11 — Optional Future Enhancements

| # | Task | Priority | Status |
|---|---|---|---|
| 98 | University email domain restriction on signup | Medium | Backlog |
| 99 | Bookmarks screen showing user's saved posts | Medium | Backlog |
| 100 | Comments section on each post (Firestore subcollection) | Low | Backlog |
| 101 | Push notifications via Expo Notifications + FCM for new uploads in a subject | Low | Backlog |
| 102 | Admin role to moderate and delete inappropriate posts | Medium | Backlog |
| 103 | Sort posts: Most Downloaded / Newest / Oldest toggle | Low | Backlog |
| 104 | Offline reading mode — cache downloaded PDFs locally | Medium | Backlog |
| 105 | Google Sign-In via expo-auth-session + Firebase Google provider | Low | Backlog |
| 106 | Cloudinary AI-based duplicate file detection (using asset tags) | Low | Backlog |
| 107 | iOS App Store release (requires Apple Developer account — $99/yr) | Medium | Backlog |

---

## 14. Risks & Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Cloudinary upload fails on slow/unstable networks | High | Show retry button on error; validate file before upload; limit to 20MB |
| react-native-pdf incompatible with some Android versions | Medium | Test on API 26–34; fallback to `Linking.openURL(cloudinaryUrl)` to open in browser |
| Firestore free tier quota hit (50K reads/day) | High | Paginate strictly (10 posts/page); cache posts in Zustand store; avoid redundant reads |
| Cloudinary free tier bandwidth exceeded (25GB/month) | Medium | Monitor Cloudinary dashboard; use PDF compression in upload preset; add file size cap |
| Firestore index errors on combined subject+year+type filters | Low | Click the index creation link in the Firebase error log; indexes auto-build in ~1 min |
| Unauthorized access to Cloudinary files | Medium | Cloudinary URLs are obscure by default; use signed URLs for sensitive content (future) |
| Expo SDK breaking change on upgrade | Low | Pin Expo SDK version; only upgrade during dedicated maintenance sprints |
| Play Store rejection | Medium | Follow Play Store content policy; include privacy policy URL; complete Data Safety form |

---

## 15. Estimated Timeline

| Phase | Description | Time Estimate |
|---|---|---|
| Phase 1 | Project Setup, Firebase + Cloudinary Config | 1 day |
| Phase 2 | Theme, Navigation & Base Components | 1–2 days |
| Phase 3 | Authentication (Login / Signup) | 1–2 days |
| Phase 4 | Upload Feature (Cloudinary) | 2–3 days |
| Phase 5 | Home Feed | 1–2 days |
| Phase 6 | Search & Filter | 1–2 days |
| Phase 7 | Post Detail Screen | 2 days |
| Phase 8 | Profile Screen | 1 day |
| Phase 9 | Testing & Polish | 2–3 days |
| Phase 10 | Build & Release (EAS) | 1–2 days |
| **Total** | **Complete MVP — Android + iOS** | **~13–18 days** |

---

*Acadence PRD — Version 1.0*
*"All Your Academic Resources. One Place."*
*Built with TypeScript · React Native · Expo · Firebase · Cloudinary*
