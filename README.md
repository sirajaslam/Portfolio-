# Siraj Aslam | Personal Portfolio

A responsive personal portfolio showcasing my work in web development, UI/UX design, and video editing. It features a beige visual theme, animated skill badges, project categories, direct GitHub links, professional experience, education, and a downloadable CV.

## Tech stack

- Next.js (App Router) and React
- JavaScript
- Tailwind CSS
- GSAP
- React Icons

## Getting started

Install Node.js 22 LTS or newer and Git, then run:

```bash
git clone https://github.com/sirajaslam/Portfolio-.git
cd Portfolio-
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

The project generates a static export in `out/`. The start script serves that export locally.

## Folder structure

```text
Portfolio-/
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/
│   ├── videos/
│   └── resume.pdf
├── scripts/
│   └── serve-static.mjs
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── robots.js
│   ├── components/
│   └── data/
├── .gitignore
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── README.md
```

## Customization

| File or folder | Purpose |
| --- | --- |
| `src/app/globals.css` | Theme, responsive design and styles |
| `src/components/` | Reusable website sections and project cards |
| `src/data/profile.js` | Personal information and social links |
| `src/data/projects.js` | Project descriptions, media and repository URLs |
| `src/data/skills.js` | Technology icons and featured skills |
| `src/data/contact.js` | Email composition links |
| `src/data/education.js` | Education details |
| `src/data/experience.js` | Professional experience |
| `src/data/services.js` | Services offered |
| `public/images/projects/` | Project screenshots |
| `public/videos/` | Video editing samples |
| `public/resume.pdf` | Public CV |

## Deployment on Vercel

1. Sign in at [Vercel](https://vercel.com/).
2. Create a new project and import this GitHub repository.
3. Select Next.js as the framework preset and use the repository root.
4. Use `npm run build` to build the project. The static export is generated in `out/`.
5. Deploy and verify the live website.

The project does not require backend credentials or environment variables.

## Contact and project links

Both contact CTAs open a pre-addressed email in Gmail. Visitors send their messages from their email account; no automatic email delivery service is configured. A native email app option is also available.

All 11 public project repositories verified on December 24, 2026 have direct links. TravelHub and NutriFusion need their public repository URLs. Project screenshots and video samples can be added when available.

## Author

**Siraj Aslam** — [GitHub](https://github.com/sirajaslam)

