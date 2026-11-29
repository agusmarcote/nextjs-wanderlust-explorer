# Wanderlust Explorer 🌍

A modern **Next.js** application for discovering travel destinations and planning your next adventure. Built with the latest web technologies.

## 🎨 Design References

This project takes visual and UX inspiration from two leading travel-discovery platforms:

### [Airbnb Experiences](https://www.airbnb.es/experiences)
The primary reference for layout and content presentation. Key aspects taken as inspiration:
- **Card design** — clean, minimal cards with essential info at a glance (photo, title, rating, price)
- **Responsive grid** — masonry-like card grid that adapts gracefully across screen sizes
- **Navigation bar** — simple, unobtrusive top navbar that keeps the focus on content
- **Overall simplicity** — uncluttered pages where the experiences are the hero

### [Viator](https://www.viator.com/)
The secondary reference for interaction patterns and top-bar elements. Key aspects taken as inspiration:
- **Search bar** — prominent, centrally placed search that invites discovery
- **Top-right action buttons** — icons and CTAs (like sign-in, cart, help) positioned in the navbar's right side
- **Filter UX** — category and destination filters that feel intuitive and responsive

> These references guide the design decisions for layout, navigation, cards, search, and filtering — adapted to the project's own branding and technical constraints.

## 🚀 Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) 4
- **Linting:** [ESLint](https://eslint.org/)
- **Runtime:** [React](https://react.dev/) 19

## 📁 Project Structure

```
src/
├── app/               # Application routes (App Router)
│   ├── globals.css    # Global styles with Tailwind CSS
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Home page
├── ...
public/                # Static assets
└── ...
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ (recommended: 22+)
- npm 10+

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Edits to `src/app/page.tsx` will auto-refresh.

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## 📖 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## ☁️ Deploy

Deploy on [Vercel](https://vercel.com/new) (created by the Next.js team) for the best platform experience.

---

_Generated with `create-next-app --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`._
