# STUDIO — 3D Motion Design Portfolio

A premium, Awwwards-style portfolio site for a 3D motion design studio. Built with Next.js 14 App Router, React Three Fiber, GSAP, and Tailwind CSS v4.

## Stack

- Next.js 14 (App Router) + TypeScript
- React Three Fiber + drei + three
- GSAP + ScrollTrigger
- Tailwind CSS v4
- @emailjs/browser
- lucide-react

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## EmailJS setup

The contact form uses [EmailJS](https://www.emailjs.com/) to send messages without a backend.

1. Create a free EmailJS account and set up a service + template.
2. Create a `.env.local` file in the project root with:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

3. Restart the dev server.

The template should accept the following variables: `from_name`, `from_email`, `project_type`, `message`.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm start` — run production build
- `npm run lint` — lint

## Structure

```
/app          — App Router entry (layout, page, globals)
/components   — Page sections and UI
/lib          — Data and animation helpers
```
