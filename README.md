# Pizza Academy website
Vite + React + TypeScript + Tailwind CSS v4. UZ / EN / RU.

    npm install
    npm run dev      # http://localhost:5173
    npm run build    # production build -> dist/
    npm run preview  # http://localhost:4173

- Copy/translations: `src/lib/dict.ts`
- Branches, phones, Telegram, results, mentors, lead submit hook: `src/lib/data.ts`
- Photos: drop files into `public/images/...` (see the README there). Missing photos show illustrated placeholders.

## Deploy
Static site — no server needed. `npm run build` outputs `dist/`.
- **Vercel / Netlify / Cloudflare Pages:** import this repo. Framework: Vite, build command `npm run build`, output directory `dist`. Deploy at the domain root (image paths start with `/`).
- Before launch, see the checklist: real photos, verified results, branch addresses/hours, Telegram handle, and `submitLead()` in `src/lib/data.ts`.
