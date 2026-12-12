# Purusottam Dash — Portfolio

Personal portfolio website for **Purusottam Dash**, B.Tech CSE (AI & ML) student at ITER, Siksha 'O' Anusandhan University, Bhubaneswar.

Live site: [https://purusottamdash.vercel.app](https://purusottamdash.vercel.app)

## Sections

- **Hero**: Introduction, availability for AI/ML and Data Science internships, and links to projects, resume, GitHub, and LinkedIn.
- **Projects**: SwipeX, Air Quality Index Prediction, FreshLens AI, and FitSync with verified technical details, screenshots/diagrams, expandable problem/challenge notes, and repository links.
- **Experience**: Internships at Infosys Springboard, upSkill Campus, and Whizzo Infotech.
- **Skills**: Compact rows grouped by category across Python, SQL, ML/DL, Computer Vision, Data, Web/Backend, Databases, and Deployment tools.
- **Education**: B.Tech CSE (AI & ML), 2024–2028.
- **Certifications**: Resume certifications with a toggle to show the rest.
- **Contact**: Contact form backed by `/api/contact` (Resend) alongside email, GitHub, LinkedIn, and PDF resume download.

## Tech Stack

- Next.js 16 (App Router, Turbopack, TypeScript)
- React 19
- Tailwind CSS 4
- Structured JSON data in `src/data/knowledge/` as the single source of truth

## Local Development

```bash
npm install
npm run dev
```

To enable email sending via `/api/contact`, set `RESEND_API_KEY` in `.env.local`.

Build and lint:

```bash
npm run lint
npm run build
```

## Contact

- Email: purusottamdash0@gmail.com
- GitHub: [https://github.com/puruxai](https://github.com/puruxai)
- LinkedIn: [https://www.linkedin.com/in/purusottam-dash-b51a3a329](https://www.linkedin.com/in/purusottam-dash-b51a3a329)
