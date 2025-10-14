# LLHAR Frontend Implementation Blueprint (Web App)

## 🧭 Overview

**LLHAR** is an AI-native real estate platform that digitizes the rental and property management lifecycle — from onboarding and document verification to contract management, payments, and intelligent property matching.

This document provides a **developer-friendly implementation blueprint** for the **LLHAR Web Frontend**, built with **Next.js**, **React**, and **Tailwind CSS**. It summarizes all critical user flows, integrations, and frontend logic required to bring the product to production.

---

## 🏗️ Architecture Overview

### Frontend Stack
- **Framework:** Next.js (App Router)
- **Language:** JavaScript (ES6+)
- **Styling:** Tailwind CSS
- **Auth & Storage:** Supabase (Auth, Storage, Edge Functions)
- **Realtime Communication:** Supabase Realtime / WebSocket Channel
- **API Communication:** REST (via Supabase Functions or API Gateway)

### Architecture Principles
- **Single WebSocket connection per session**: `/ws/notifications/{user_id}`
- **Re-fetch logic**: Trigger revalidation with React Query / SWR instead of direct state mutation.
- **Role-based routing**: Tenant, Owner, and Guest flows.
- **Hybrid Rendering:** Static landing + SSR for search results.

---

## ⚙️ Project Setup

```bash
# Clone repository
git clone https://github.com/LLHAR/llhar-frontend.git

# Navigate to project
cd llhar-frontend

# Install dependencies
npm install

# Create .env.local file
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Run development server
npm run dev
```

---

## 🗂️ Folder Structure

```
/pages
 ├── index.js                  # Landing page
 ├── signup.js                 # Registration page
 ├── verify-email.js           # Email verification
 ├── onboarding/
 │    ├── profile.js           # Profile setup
 │    └── documents.js         # Document uploads
 ├── dashboard.js              # Onboarding dashboard
 ├── explore-as-guest/
 │    ├── dashboard.js         # Guest mode experience
 │    └── documents.js         # Simulated document upload
/lib
 ├── supabaseClient.js         # Supabase configuration
 └── hooks/                    # Custom React hooks
/components
 ├── forms/                    # Shared form elements
 ├── layouts/                  # Page wrappers
 └── ui/                       # Buttons, modals, alerts
```

---

## 🔑 Core User Flows

### 1. Landing Page (`/`)

**Purpose:** Introduce LLHAR’s value proposition & funnel users into signup or guest mode.

**Highlights:**
- Tabs for `Buy | Rent | Sell`
- Smart Search bar → redirects to `/search?q=query`
- CTAs: “List Your Property”, “Get LLHARScore™”

**Code:** `pages/index.js`

```js
// Simplified example
<div className="text-center py-20 bg-white">
  <h1 className="text-4xl font-bold text-blue-900">Find your next property, intelligently.</h1>
  <div className="flex justify-center mt-6 gap-4">
    <Link href="/signup" className="btn-primary">Create Free Account</Link>
    <Link href="/explore-as-guest/dashboard" className="btn-secondary">Explore as Guest</Link>
  </div>
</div>
```

---

### 2. Sign Up Page (`/signup`)

**Purpose:** Create a user account and capture intent (Tenant / Owner).

**Backend:** `POST /auth/signup` → Supabase Auth → stores role in `user_metadata.role`.

**Highlights:**
- Role selection (Tenant | Owner)
- OAuth login (Google / Apple)
- Terms acceptance before submit

**Code Summary:**

```js
const { data, error } = await supabase.auth.signUp({
  email, password,
  options: { data: { role } }
});
```

**Post-Signup Trigger:**
- A Supabase trigger auto-creates a profile in `public.profiles` using the `auth.users` metadata.

---

### 3. Email Verification (`/verify-email`)

**Purpose:** Confirm user’s email before onboarding.

**Flow:**
- Supabase sends verification email automatically.
- User clicks link → redirected back to `/onboarding/profile`.

**UI Goal:** Minimal, clear confirmation message.

---

### 4. Onboarding Profile Setup (`/onboarding/profile`)

**Purpose:** Capture personal info (name, DNI, phone, country).

**Backend:** `POST /user/profile` → Supabase Edge Function (`onboarding-agent`).

**Key Logic:**
- Protected route (requires Supabase session)
- Displays selected role from metadata
- After save → `/onboarding/documents`

**Code Summary:**

```js
const { data, error } = await supabase.functions.invoke('onboarding-agent', {
  body: { action: 'update-profile', profileData }
});
```

---

### 5. Document Uploads (`/onboarding/documents`)

**Purpose:** Upload required documents for verification (DNI, Payslip, etc.)

**Backend:**
1. Upload file → Supabase Storage (`documents` bucket)
2. Trigger DocAgent via Edge Function (`gestor-documental-agent`)

**Flow:**  
`upload → status: Uploading → Processing → Verified/Rejected`

**Realtime Updates:** Supabase Realtime subscribes to the user’s `documents` table.

```js
supabase.storage.from('documents').upload(filePath, file);
supabase.functions.invoke('gestor-documental-agent', {
  body: { action: 'register-new-document', filePath, documentType }
});
```

---

### 6. Dashboard / Progress Tracker (`/dashboard`)

**Purpose:** Show onboarding progress and guide next step.

**Backend:** `GET /onboarding/status/{user_id}` → OnboardingAgent.

**UI:** Checklist view with status icons and dynamic CTA (“Upload Documents”, “Continue Onboarding”, etc.)

**Logic Example:**
```js
if (status.documents === 'pending') next = '/onboarding/documents';
else if (status.scoring === 'pending') next = '/dashboard/score';
```

---

## 🧪 Guest Mode / Explore as Guest

### Overview
Allows unauthenticated users to explore LLHAR’s dashboard experience with **synthetic demo data**.  
Purpose: **Convert curious visitors into registered users**.

### Flow
`Landing Page → Explore as Guest → Simulated Dashboard → Simulated Document Upload → CTA to Sign Up`

### Guest Dashboard (`/explore-as-guest/dashboard`)

**Backend:** `GET /demo/dashboard-data`  
**Purpose:** Display mock profile, property, and LLHARScore.  
**CTA:** “Sign Up to Unlock All Features”.

```js
export async function getServerSideProps() {
  const demoData = {
    profile: { name: 'Alex Doe (Demo)', status: 'Verified' },
    property: { address: '123 Innovation Ave, Madrid', LLHARScore: 88 },
  };
  return { props: { demoData } };
}
```

### Simulated Document Upload (`/explore-as-guest/documents`)

**Backend:** `POST /documents/simulate-upload` (non-persistent dry run)  
**Purpose:** Visualize AI verification steps without storing files.

**Steps Displayed:**
1. Uploading...
2. Processing by DocAgent...
3. Verification Complete → Mock LLHARScore

**Conversion CTA:** “Create My Free Account”

---

## ⚡ Realtime Notifications

Each user session connects to `/ws/notifications/{user_id}`.  
The WebSocket handler receives events and triggers SWR cache invalidation for fresh data fetching.

**Example Payload:**
```json
{ "event": "document.verified", "data": { "doc_id": "123" } }
```

---

## 🧩 Integrations

| Service | Purpose | Key Usage |
|----------|----------|-----------|
| **Supabase Auth** | Authentication & OAuth | `supabase.auth.signUp`, `getUser()` |
| **Supabase Storage** | File upload & retrieval | `.storage.from('documents').upload()` |
| **Edge Functions** | Backend orchestration | `onboarding-agent`, `gestor-documental-agent` |
| **Supabase Realtime** | Live UI updates | `on('postgres_changes', ...)` |
| **Next.js Middleware** | Route protection | Redirect unauthenticated users |

---

## 🚀 Deployment Notes

### Recommended Setup
- **Vercel** for hosting (Next.js optimized)
- **Supabase** for backend (Auth, Storage, Functions)
- **Environment Variables:** Use `.env.local`
- **Static Generation:** For landing & marketing pages
- **SSR:** For dynamic pages like `/search` or `/dashboard`

### Build Command
```bash
npm run build && npm start
```

### Production Checklist
- [ ] Configure Supabase buckets with restricted public access.
- [ ] Enforce role-based access in middleware.
- [ ] Enable custom domain + SSL.
- [ ] Optimize Tailwind build (`NODE_ENV=production`).
- [ ] Set Realtime DB policies for secure subscriptions.

---

## 🧠 Summary

The LLHAR Frontend is designed for **clarity, trust, and engagement** — guiding users from curiosity to verified onboarding.  
Its modular, event-driven design allows **rapid iteration**, **secure scaling**, and **AI-driven enhancements** across roles and platforms.

> **Next Step:** For Mobile implementation, see `MOBILE_README.md` (TikTok-style feed & engagement flows).

---

© 2025 LLHAR — Frontend Architecture & Implementation Blueprint
