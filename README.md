This is the `1-DEGREE SHIFT Signal` Next.js application.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Supabase Setup

The app uses Supabase for data storage. Create a `organizations` table with the expected fields in your Supabase project before launching the app. The API routes will seed starter organizations automatically on first request.

## App Structure

- `/` — Dashboard
- `/signals` — Filterable organization list
- `/methodology` — Signal methodology overview
- `/scoring` — SHIFT Score model
- `/pipeline` — Kanban pipeline board
- `/pilot` — 90-day pilot plan
- `/add` — Add a new organization

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
