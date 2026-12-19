# Rohit Gupta — Developer Portfolio

A modern, responsive personal developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide React**.

Designed to represent **Rohit Gupta** (`B.Tech CSE | 2025–2029`, **ABES Engineering College, Ghaziabad**) and showcase his learning journey in **AWS Cloud**, **DevOps**, **Docker**, **C++ & DSA**, and **Full-Stack Software Development**.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (Dark theme by default with Light/Dark toggle)
- **Icons:** Lucide React + custom accessible SVG brand icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Updating Content

All portfolio data is centralized in `src/data/portfolioData.ts`:

- **Projects:** Edit the `PROJECTS` array in `src/data/portfolioData.ts` to add new repositories, descriptions, tech stacks, or live demo URLs.
- **Skills:** Update `SKILL_CATEGORIES` in `src/data/portfolioData.ts` with honest skill status tags (`Using in Projects`, `Practicing`, `Learning`).
- **Certifications:** Add verified certificate objects to the `CERTIFICATES` array in `src/data/portfolioData.ts`. You can place certificate PDFs or images inside `public/certificates/` and reference them as `/certificates/your-file.pdf`.
- **Resume:** Place your PDF resume in `public/resume.pdf` and add a download button in `Hero.tsx` or `Contact.tsx` linking to `/resume.pdf`.
- **Contact Form:** To enable live email submissions from the contact form, create a `.env` file with:
  ```env
  VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
  ```

## Deployment

### Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Add `VITE_CONTACT_FORM_ENDPOINT` under Environment Variables if using the contact form, then deploy.

### Deploy to Netlify

1. Push this repository to GitHub.
2. Create a new site from Git in [Netlify](https://www.netlify.com/).
3. Set **Build command** to `npm run build` and **Publish directory** to `dist`.
4. Deploy.
