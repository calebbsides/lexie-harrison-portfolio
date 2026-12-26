# Alexandra Harrison — School Counseling Portfolio

A professional school counseling portfolio built as a static single-page application (SPA). Hosted on Vercel.

Deployed URL: https://lexie-harrison-portfolio.vercel.app

## Tech Stack

- **Frontend** — Vite + React + TypeScript + Material UI
- **Hosting** — Vercel
- **Contact Form** — Formspree (no backend required)

## Project Structure

```
.
├── client/               # Vite + React TypeScript app
│   ├── src/
│   │   ├── components/   # NavBar, Footer, ContactForm, section components
│   │   ├── data/         # Static content data files (edit these to update content)
│   │   ├── test/         # Vitest + React Testing Library tests
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── theme.ts      # Custom MUI theme (colors, typography)
│   └── package.json
└── vercel.json           # Vercel build and routing config
```

## Local Development

**Prerequisites:** Node.js 20+, npm

```bash
npm install        # install all workspace dependencies
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build → client/dist/
npm run test       # run all tests
```

## Updating Content

All portfolio content lives in `client/src/data/`. Edit the relevant file and push to deploy:

| File | Section |
|---|---|
| `credentials.ts` | Certifications & Credentials |
| `projects.ts` | Projects & Presentations |
| `leadership.ts` | Leadership & Advocacy |
| `artifacts.ts` | Counseling Services Artifacts |
| `practicum.ts` | Practicum & Internship |
| `professionalDev.ts` | Professional Development |
| `contact.ts` | Contact info (email, service area) |

The Introduction, Resume, and Professional Development narrative are edited directly in their section components under `client/src/components/sections/`.

To update the headshot, replace `client/public/headshot.jpg`.

To update the resume PDF, replace `client/public/resume.pdf`.

## Contact Form Setup

1. Sign up at [formspree.io](https://formspree.io) and create a new form
2. Copy your form ID (e.g. `xpwzabcd`)
3. Replace `REPLACE_WITH_YOUR_FORM_ID` in `client/src/components/ContactForm.tsx`

## Deployment

The site is hosted on [Vercel](https://vercel.com). Build settings live in `vercel.json`.

Pushing to `master` deploys to production automatically, and other branches get preview deployments. Lint and tests run first, and a failure stops the deploy. To deploy manually with the [Vercel CLI](https://vercel.com/docs/cli):

```bash
vercel link        # first time only: link this folder to the Vercel project
vercel             # preview deployment
vercel --prod      # production deployment
```

## Theme Customization

Edit `client/src/theme.ts` to change colors and typography. The current palette uses deep teal (`#00695C`) as the primary color and warm amber (`#E65100`) as the secondary.
