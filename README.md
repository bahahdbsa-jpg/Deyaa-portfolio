# DEY'A AL-DEEN ABU-FARASH — Clinical Case Portfolio

A modern, premium clinical portfolio website for DEY'A AL-DEEN ABU-FARASH, showcasing endodontic, restorative, and prosthodontic dental cases.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Adding Clinical Images

Place your clinical photos in `/public/cases/` with these filenames:

- `rct-upper-4-access-cavity.png`, `rct-upper-4-master-cone.png`, `rct-upper-4-obturation.png`
- `rct-upper-6-access-cavity.png`, `rct-upper-6-master-cone.png`, `rct-upper-6-obturation.png`
- `rct-lower-6-access-cavity.png`, `rct-lower-6-master-cone.png`, `rct-lower-6-obturation.png`
- `mol-complex-before.png`, `mol-complex-after.png`
- `class-1-before.png`, `class-1-after.png`
- `fixed-prosthodontics-prep.png`

SVG placeholders are included until PNG images are uploaded. The site automatically falls back to SVG if PNG is not found.

## Project Structure

```
src/
├── app/                  # Next.js pages
│   ├── cases/[id]/       # Case detail pages
│   ├── layout.tsx
│   └── page.tsx          # Home page
├── components/           # Reusable UI components
├── context/              # Lightbox context
├── data/                 # Cases, videos, services data
├── hooks/                # Custom hooks
└── types/                # TypeScript types
public/
└── cases/                # Clinical images
```

## Features

- Full-screen hero with animated background
- Filterable & searchable case grid
- Individual case detail pages with timeline & gallery
- Image lightbox with keyboard navigation
- Video showcase placeholders
- Treatment journey section
- Animated stats counter
- Services & contact sections
- Fully responsive design
- Glassmorphism UI with navy/teal/mint theme

## Build

```bash
npm run build
npm start
```

## License

© 2025 DEY'A AL-DEEN ABU-FARASH. All rights reserved.
