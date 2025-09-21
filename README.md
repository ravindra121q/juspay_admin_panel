# 📊 SaaS Dashboard (React + Tailwind)

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-frontend_tool-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](#-license)
[![Deployed](https://img.shields.io/badge/Live-Demo-brightgreen?logo=vercel)](#-deployment)


## 🛠️ Table of Contents

- [About the Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Deployment](#-deployment)

---

## 🚀 About the Project

This project is a **pixel-perfect implementation** of a SaaS Dashboard based on the provided Figma designs. It demonstrates **modern frontend development practices** with an emphasis on:

- Scalable and modular React architecture.
- **Meaningful micro-interactions** and smooth animations for better UX.
- Cross-browser compatibility (Chrome, Firefox, Safari, Edge).

The dashboard includes reusable components, charts, tables, modals, and a theme toggle system (light/dark mode).

---

## ✨ Features

- 🎨 Pixel-perfect UI from Figma design.
- 📱 Fully responsive layout (mobile, tablet, desktop).
- 🌙 Dark & Light theme support with persistence.
- ⚡ Built with **React + Vite** for blazing-fast performance.
- 🛠️ Reusable components with clean and modular structure.
- 🎞️ Micro-interactions and transitions for enhanced UX.
- 🌐 Cross-browser compatibility.

---

## 🛠️ Tech Stack

- **React 18** (Hooks, Context API)
- **Vite** (development + build tool)
- **TailwindCSS** (utility-first styling)
- **Framer Motion** (animations & micro-interactions)
- **Axios / Fetch API** (data fetching, if required)

---

## 📂 Project Structure

src/
│── assets/
│── components/
│   ├── charts/
│   ├── common/
│   └── layout/
│       ├── Auth/
│       ├── Footer/
│       ├── LoginLayout/
│       ├── NavBar/
│       └── Sidebar/
│── context/
│── hooks/
│── lib/
│── pages/
│   ├── Dashboard/
│   └── Orders/
│── routes/
│── services/
│── utils/
│── App.jsx
│── main.jsx
│── index.css
│── tailwind_colors_complete.css
└── App.css

# repo root
├── public/
├── .gitattributes
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── successIcon.png
├── tailwind.config.js
├── vercel.json
└── vite.config.js


## ⚙️ Installation & Setup

### Prerequisites
- Node.js >= 18.x
- npm or yarn

### Steps
\`\`\`bash
# Clone the repository
git clone https://github.com/ravindra121q/juspay_admin_panel

# Navigate to project folder
cd juspay_admin_panel

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\`\`\`

---

## 🌍 Deployment

Deployed using **Vercel**
👉 [Live Demo Link](https://juspay-admin-panel-ten.vercel.app/)

---

## 📑 Design Decisions & Challenges

### Key Design Choices
- Used **TailwindCSS** for utility-first, scalable styling.
- Adopted **Context API** for theme management.
- Component-driven approach for reusability & maintainability.

### Challenges Faced
- Ensuring pixel-perfect match with Figma designs.
- Managing responsive behavior for complex grid layouts.
- Implementing smooth animations without performance issues.

### Improvements Made
- Added accessibility features (ARIA roles, semantic HTML).
- Optimized build for faster loading.
- Implemented persistent theme toggle using \`localStorage\`.

---


---

# 🚧 Implementation
1. **Scaffold**
   - `npm create vite@latest` → React + JSX
   - Install Tailwind, autoprefixer, postcss
   - Install `react-router-dom`, `apexcharts`, `react-apexcharts`, optionally `clsx`
2. **Tailwind**
   - Configure `tailwind.config.js` with JIT and custom colors matching design
   - Add base font and global styles
3. **Routing & Auth**
   - Create `/login`, `/dashboard`, `/orders`
   - Simple client-side auth: check against `admin@gmail.com` / `admin@1234`
   - Protect routes with a small `PrivateRoute` wrapper
4. **Layout**
   - Responsive sidebar & top header (collapsible on small screens)
5. **Dashboard**
   - KPI cards (use CSS transforms/hover)
   - Charts: use ApexCharts wrapper components (bar / line). Use the bar configuration we iterated on (flat bottom + rounded top cap).
   - Use skeleton loaders for async feel
6. **Order List**
   - Table with columns: Order ID, Customer, Date, Amount, Status
   - Search: debounced client-side search filtering on relevant fields
   - Sorting: multi-column toggles (asc → desc → default) or single column with indicator
   - Pagination: simple client-side pagination
7. **Microinteractions**
   - Card hover (translateY(-4px) + shadow)
   - Button ripple/hover
   - Sort icon transitions and sort direction animation
8. **Accessibility**
   - Button `aria-pressed`, inputs labeled, `role="status"` for loaders
   - Keyboard focus states visible
9. **Polish**
   - Cross-browser test
10. **Deploy**
    - Push `main` to GitHub and connect to Vercel

---


## 📬 Contact

👨‍💻 Developed by **Ravindra**
- GitHub: [@ravindra121q](https://github.com/ravindra121q)
- LinkedIn: [Ravindra](https://www.linkedin.com/in/ravindra-react-developer/)
- Email: [ravindra.dev07@gmail.com](mailto:ravindra.dev07@gmail.com)
