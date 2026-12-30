# Pavan Kumar K Portfolio

A recruiter-focused single-page portfolio built with React, Vite, TypeScript and Tailwind CSS.

## Local setup

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Edit portfolio content

Update `src/data/portfolio.ts`. It contains the name, role, summary, skills, projects, experience, education, certifications, social links and resume path.

- Add project screenshots to `public/projects/`.
- The resume is `public/resume.pdf`.
- Keep empty arrays and empty social fields when content is unavailable. Empty sections are hidden automatically.

## Build

```powershell
npm run build
npm run preview
```

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Use these settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy the project.
