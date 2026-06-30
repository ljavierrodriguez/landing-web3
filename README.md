# Aetheris Protocol | Web3 Landing Page

Aetheris Protocol is a premium, high-performance Web3 landing page showcasing dynamic decentralized asset tracking, smart account recovery options, and a beta registration whitelist gateway. It features a futuristic dark-mode aesthetic with custom fluid glassmorphism layers, neon gradient backdrops, and active micro-animations.

---

## 📸 Visual Previews

### Desktop Layout (1280px)

| **1. Hero Section** | **2. Core Values & Features** | **3. Whitelist & Collapsible FAQ** |
|:---:|:---:|:---:|
| ![Desktop Hero](screenshots/desktop_hero.png) | ![Desktop Features](screenshots/desktop_features.png) | ![Desktop Registration](screenshots/desktop_registration.png) |

---

### Mobile Layout (390px)

| **1. Hero Section** | **2. Features List** | **3. Whitelist Form** |
|:---:|:---:|:---:|
| ![Mobile Hero](screenshots/mobile_hero.png) | ![Mobile Features](screenshots/mobile_features.png) | ![Mobile Registration](screenshots/mobile_registration.png) |

---

## 🛠️ Technology Stack

The application is built on top of a modern, lightweight, and type-safe frontend layer:

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vite.dev/) (Client bundler with HMR)
- **Language**: [TypeScript 6](https://www.typescriptlang.org/) (Strict compilation check)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Using Vite compilation plugin & `@theme` CSS styling engine)
- **Animation**: [Framer Motion](https://www.framer.com/motion/) (For spring-based entry cards, height-collapsing FAQ lists, and custom fade transitions)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) (For whitelisting data verification)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🌟 Implemented Features

1. **Bilingual Localization Context (`i18n`)**:
   - Custom written context provider [useLanguage.tsx](src/hooks/useLanguage.tsx) featuring language persistency via `localStorage` and automatic browser language fallback.
   - Smooth English (`EN`) and Spanish (`ES`) dynamic toggle in the navbar.
2. **Interactive Wallet Connect Simulator**:
   - Simulated smart wallet integration providing active loader spinners and showing a truncated address (`0x4f...a89d`) on confirmation.
3. **Dynamic localized schema validation**:
   - The validation schemas dynamically re-calculate error messages inside [RegistrationForm.tsx](src/pages/landing/RegistrationForm.tsx) based on the active language configuration without requiring inputs to reset.
4. **Animated Web3 Aesthetics**:
   - Keyframe-pulse glowing background gradients, glassmorphism border properties, and custom responsive layouts.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Local Development Server
```bash
npm run dev
```
Navigate to `http://localhost:5173` to interact with the application.

### 3. Production Compilation & Check
To run type checking and create the production deployment package inside `/dist`:
```bash
npm run build
```

### 4. Local Build Preview
To preview the production bundle locally:
```bash
npm run preview
```
