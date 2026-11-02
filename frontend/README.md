# CareerPath AI — Frontend Client Architecture

This directory houses the modern, high-performance client application for **CareerPath AI**, engineered using **React 19**, **TypeScript**, and **Vite 8**.

---

## 🎨 Design Philosophy & UX Standards

- **Inspiration:** Inspired by **Linear**, **Notion**, and **Stripe**—focused on clean typography, crisp borders, subtle glassmorphism, and minimal distractions.
- **Dual-Theme Color System:**
  - **Forest Dark Mode (`[data-theme="dark"]`):** Deep near-black forest background (`#121915`), elevated card surfaces (`#1B241F`), crisp sage text (`#E7EEE8`), and electric lime accents (`#D7FA75`).
  - **Warm Off-White Light Mode (`[data-theme="light"]`):** Warm sage background (`#F5F7F3`), crisp white surfaces (`#FFFFFF`), dark forest text (`#1D2824`), and subtle green highlights.
- **Theme-Adaptive Custom Dropdowns:** Custom keyboard-accessible popovers that eliminate native OS white box quirks in dark mode.
- **Subtle 3D & Micro-Interactions:** Hardware-accelerated CSS 3D transforms, rotating chevrons, and active route pills with zero layout shift.

---

## 📁 Source Directory Structure

```text
frontend/src/
├── api.ts                     # Axios client with automated Bearer token injection
├── main.tsx                   # React 19 application entrypoint
├── App.tsx                    # Route definitions (Public & Protected)
├── index.css                  # Global CSS variables, themes, and utility resets
├── context/
│   ├── AuthContext.tsx        # Authentication state, login/signup/logout, and onboarding
│   └── ThemeContext.tsx       # Dual-theme provider with localStorage synchronization
├── components/
│   ├── BrandLogo.tsx          # Vector brand logo with progress curve & spark
│   ├── CustomCursor.tsx       # Interactive responsive cursor with hover reactivity
│   ├── Navbar.tsx             # Notion-styled sticky navigation bar & mobile drawer
│   ├── Navbar.module.css      # Dropdown popovers, responsive animations, and pills
│   ├── ThemeToggle.tsx        # Seamless dark/light mode toggle
│   ├── Chatbot.tsx            # Floating AI career advisor widget
│   └── auth/
│       ├── AuthLayout.tsx     # Unified layout wrapper for authentication pages
│       ├── AuthVisualBackground.tsx # High-fidelity 3D career illustrations & motion
│       └── ProtectedRoute.tsx # Route guard redirecting unauthenticated users to /login
└── pages/
    ├── LandingPage.tsx        # Hero showcase, 6-stage journey, interactive rubric preview
    ├── DashboardPage.tsx      # Central Career OS hub with personalized user greetings
    ├── AnalyzerApp.tsx        # Multi-format resume uploader & diagnostic scoring
    ├── EditorPage.tsx         # AI bullet refiner with Voice-to-Resume dictation
    ├── CareersPage.tsx        # 9 guided engineering career paths
    ├── CareerDetailPage.tsx   # Interactive SVG skill graphs and specialization blueprint
    ├── SkillsPage.tsx         # Skill gap matrix, verify proofs, and mastery tracking
    ├── RoadmapPage.tsx        # 7-phase step-by-step curriculum and resource library
    ├── InterviewPage.tsx      # STAR mock technical & behavioral rehearsal arena
    ├── PortfolioPage.tsx      # Verified proof-of-work capstones & demo links
    ├── PricingPage.tsx        # Transparent tiers (Starter, Pro, Campus)
    ├── HistoryPage.tsx        # Historical resume evaluation reports
    ├── AboutPage.tsx          # Open rubric methodology & transparency philosophy
    ├── SettingsPage.tsx       # System privacy, data export, and local storage purge
    └── auth/
        ├── LoginPage.tsx      # Credential authentication with inline validation
        ├── SignupPage.tsx     # Strict registration with name & password validation
        ├── ForgotPasswordPage.tsx # Password recovery flow
        ├── ResetPasswordPage.tsx  # Secure tokenized password reset
        ├── CareerOnboardingPage.tsx # 5-step wizard building initial digital twin
        └── WelcomePage.tsx    # Welcome summary & direct workspace entry
```

---

## 🛠️ Development & Build Commands

Inside `frontend/`:

```bash
# Install dependencies
npm install

# Start Vite local development server with Hot Module Replacement (HMR)
npm run dev

# Run TypeScript type check and compile production bundle
npm run build

# Preview production build locally
npm run preview

# Run code linter
npm run lint
```

---

## 🔌 API Client & Authentication

All HTTP communication is handled via [`api.ts`](file:///c:/Users/T%20.%20Srivalli/OneDrive/Documents/Desktop/Resume-Anaylisis/frontend/src/api.ts):
- Requests automatically read `careerpath_token` from `localStorage` or `sessionStorage` and attach it as an `Authorization: Bearer <token>` header.
- Responses pass through an error interceptor that unwraps FastAPI Pydantic validation errors into readable feedback.

