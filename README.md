# Khushal Dangar - Personal Portfolio

A modern, responsive personal portfolio for Khushal Dangar, an incoming
Computer Science and AI student building useful products, AI tools, and
internet-native projects.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React icons

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and select **Add New Project**.
3. Import the GitHub repository.
4. Keep the detected framework preset as **Next.js**.
5. Click **Deploy**.

No environment variables are required. Vercel automatically supplies the
production URL used by the site metadata.

For a custom domain, you can optionally set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

This keeps Open Graph and social preview URLs tied to the final production
domain.
