# Nandhini Mari M | Portfolio

Cinematic, streaming-inspired portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lenis and Lucide icons.

## Run locally (VS Code)
1. Install Node.js 18 or newer.
2. Open this folder in VS Code (File > Open Folder).
3. Open the terminal (Ctrl+`) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the URL printed in the terminal (usually http://localhost:5173).

Production check: `npm run build` then `npm run preview`.

## Edit content
Everything is in `src/data/portfolio.ts`:
- `profile`: name, intro, CGPA, `photo` and `resume` paths
- `contact`: email, LinkedIn, GitHub (buttons appear only when filled)
- `projects`: text, tech tags, optional `image` and `links`
- `education`, `experience`, `skillGroups`, `leadership`, `achievements`
- `viewerProfiles`: the four welcome views and their section order

Images: put files in `public/images/` and reference them as `/images/yourfile.jpg`.
Resume: put `resume.pdf` in `public/` and set `profile.resume` to `'/resume.pdf'`.

## Deploy on Vercel
**Dashboard:** push this folder to a GitHub repository, then on vercel.com choose Add New > Project, import the repository and click Deploy. Vercel detects Vite automatically (build `npm run build`, output `dist`).

**CLI:**
```bash
npm i -g vercel
vercel
vercel --prod
```
