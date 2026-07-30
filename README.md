# Modern Next.js Portfolio Website - Nadia Syafiqah

A modern, responsive, and high-performance personal portfolio website built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

Designed for **Nadia Syafiqah**, a graduate of Bachelor of Computer Science (Data Engineering) at Universiti Teknologi Malaysia (UTM) aspiring to become a **Junior Functional Consultant** and **Data Analyst**.

---

## 🌟 Key Features

- **Modern & Clean Design**: Built with a sleek `#2563EB` blue gradient accent, soft shadows, rounded cards, and glassmorphism headers.
- **Responsive Layout**: Optimized for desktop, tablet, and mobile devices with interactive hamburger navigation menu.
- **Section Highlights**:
  - **Sticky Navbar**: Smooth scrolling, active scrollSpy tracking, glass backdrop.
  - **Hero Section**: Two-column layout with status badges, role breakdown, CTA buttons, and professional profile picture.
  - **About Me**: UTM Data Engineering background, core competencies checklist, education card, and personal interests.
  - **Skills Showcase**: Categorized cards for Programming, Frontend, Data Analytics, Big Data, ERP/Business Central, and Other Tools.
  - **Selected Projects**: Project cards with custom preview images, tech badges, key highlights, and repository links.
  - **Contact Section**: Communication info cards, click-to-copy email button, and interactive contact form with state feedback.
- **Animations & Micro-Interactions**: Hover lift effects, active tab highlights, and smooth scroll transitions.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Typography**: Inter Font (via `next/font/google`)

---

## 📁 Project Folder Structure

```
portfolio/
│
├── app/
│   ├── page.tsx          # Main assembly page
│   ├── layout.tsx        # Root layout & SEO metadata
│   └── globals.css       # Global styles & Tailwind directives
│
├── components/
│   ├── Navbar.tsx        # Sticky glassmorphism header & mobile menu
│   ├── Hero.tsx          # Two-column introduction & CTAs
│   ├── About.tsx         # UTM background & core highlights
│   ├── Skills.tsx        # Categorized skill cards with icons
│   ├── Projects.tsx      # Interactive project cards & metrics
│   ├── Contact.tsx       # Contact information & interactive form
│   └── Footer.tsx        # Copyright notice & back-to-top button
│
├── public/
│   ├── profile.jpg       # Profile picture
│   └── project-images/
│       ├── power-bi-sales.jpg
│       ├── data-cleaning.jpg
│       ├── business-central.jpg
│       └── portfolio-website.jpg
│
├── tailwind.config.ts    # Custom color palette & keyframe animations
├── tsconfig.json         # TypeScript compiler configuration
├── package.json          # Dependencies & scripts
└── README.md             # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js 18.x** or higher installed on your system.

### 1. Install Dependencies

Run the following command in the project directory:

```bash
npm install
```

### 2. Run Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Production Build

To build the project for production deployment:

```bash
npm run build
npm start
```

---

## 🎨 Color Palette & Theme Rules

| Element | Color Code | Tailwind Class |
| :--- | :--- | :--- |
| **Primary Accent** | `#2563EB` | `bg-blue-600`, `text-blue-600` |
| **Secondary Accent** | `#60A5FA` | `bg-blue-400`, `text-blue-400` |
| **Background** | `#F8FAFC` | `bg-[#F8FAFC]` / `bg-slate-50` |
| **Card Surfaces** | `#FFFFFF` | `bg-white` |
| **Primary Text** | `#1E293B` | `text-slate-800` / `text-slate-900` |

---

## 📄 License & Credits

© 2026 Nadia Syafiqah. Built with Next.js and Tailwind CSS.
