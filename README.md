# 🚀 Startup Pitching Platform

The **Startup Pitching Platform** is a full-stack web application built to empower creators, entrepreneurs, and innovators to share their startup ideas in a public forum. Users can pitch their ideas using a rich Markdown editor, browse through other pitches, and vote on the ones they find most promising. The platform is designed to highlight standout entries through editor-curated picks, encourage community interaction, and help ideas gain traction — all in a clean, intuitive interface.

Built using **Next.js (App Router)**, this project integrates **GitHub OAuth authentication** using NextAuth.js, allowing users to sign in quickly and securely. Once authenticated, users can submit a startup pitch by filling in key details and writing their idea in Markdown, complete with real-time preview. Every submission is stored in a **Sanity CMS**, allowing structured content management for both users and startups.

Users can easily search and filter pitches by keywords, enabling discovery of ideas across various industries like tech, education, health, and more. View counts are dynamically updated to show engagement per pitch. A special **"Editor Picks"** section showcases hand-selected submissions deemed high-quality, helping good ideas stand out.

Unlike many frontend projects, this platform is **completely free of Tailwind CSS**. All styling is done via **handwritten global CSS**, giving you total control over the layout, color schemes, spacing, and responsiveness.

---

## ✨ Features

- 📝 **Create & Submit Pitches** — Markdown editor with real-time preview  
- 🔍 **Search & Filter Startups** — Keyword-based search with dynamic routing  
- 🔐 **Authentication** — GitHub OAuth via NextAuth.js  
- 📊 **View Counts** — Track how many times a pitch is viewed  
- 🗳️ **Editor Picks** — Highlighted submissions curated by the platform  
- 🎨 **Fully Custom Styled** — No Tailwind, styled entirely with global CSS  
- 📦 **Sanity CMS** — Structured content management for startups and users  

---

## 🛠️ Tech Stack

| Tech              | Description                                               |
|------------------|-----------------------------------------------------------|
| **Next.js 14**    | App Router support, Server Components, Route Handlers    |
| **React**         | UI rendering and interactivity                           |
| **Sanity CMS**    | Backend for content modeling (startups, users)           |
| **NextAuth.js**   | Authentication with GitHub OAuth                         |
| **Lucide React**  | Icons throughout the UI                                  |
| **React Markdown**| Live Markdown pitch editor with sanitization             |
| **Global CSS**    | Fully custom CSS styling without any utility framework   |

---

## 🚧 Project Structure Overview

```bash
.
├── app/
│   ├── api/auth/[...nextauth]/route.ts      # Auth API route
│   ├── layout.tsx                           # App root layout
│   ├── page.tsx                             # Landing page
├── components/
│   ├── Navbar.tsx
│   ├── SearchForm.tsx
│   └── StartupCard.tsx
├── sanity/
│   ├── schema.ts
│   ├── config.ts
│   └── lib/queries.ts
├── styles/
│   └── globals.css                          # Fully custom global styles
├── public/
│   └── logo.png
└── README.md
