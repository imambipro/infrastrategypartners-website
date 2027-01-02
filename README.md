# Infrastructure Strategy Partners website

A rebuild of [infrastrategypartners.com](https://infrastrategypartners.com/) as a fast, static site, keeping the current design, layout, colours, text and images. The only changes are cleaner line icons (Lucide) and subtle animations: hero slideshow with slow zoom, sections that fade in on scroll, hover effects, a sliding profile panel and an animated subscribe popup.

- **Stack:** Next.js 15 (static export), React 19, Tailwind CSS, Framer Motion, Lenis smooth scrolling.
- **Text:** shared text is in `lib/site.ts`; blog posts are in `content/posts/` and the legal pages in `content/pages/` as Markdown.
- **Images:** the original images from `/wp-content/uploads/` are copied into `public/media/` during the build by `npm run fetch-media`.
- **Preview:** every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).

## Run locally

```bash
npm install
npm run fetch-media   # copies the images from the current site
npm run dev           # http://localhost:3000
```

## Forms

The subscribe popup is built but not connected, because a static site needs a form service to deliver messages. It shows a notice that this is a preview and nothing was sent.

## Content

The text is copied exactly as it is on the live site, including the "0 +" counters, the footer name, the menu items that link nowhere, and the placeholder testimonials and success-story text.

## Option 2

A second design for the client to compare, at `/option-2/` on the same preview. It uses exactly the same text (from `lib/site.ts` and `content/`), the logo and brand greens, with a new layout: full-screen photo slideshow, glass cards, parallax photos and richer scroll animations. Its code is in `app/option-2/` and `components/v2/`.
