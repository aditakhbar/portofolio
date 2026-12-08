# Adit Akhbar — Portfolio Website

Personal portfolio website for **Adit Akhbar**, a Software Engineering (RPL) student and Junior Web Developer focused on PHP & Laravel.

## Tech Stack

- **Framework:** Astro (`^7.4.14`)
- **Styling:** Tailwind CSS (`^4.3.3`) via `@tailwindcss/vite`
- **Language:** TypeScript
- **Runtime:** Node.js (`>=22.12.0`)

## Features

- Responsive layout for desktop and mobile
- Dark / Light theme toggle with persisted preference
- Centralized content & metadata configuration in `src/data/site.ts`
- Sections: Hero, About, Skills, Projects, Education & Certifications, and Contact

## Project Structure

```text
/
├── public/              # Static assets (favicon.ico, favicon.svg)
├── src/
│   ├── components/      # UI sections (Header, Hero, About, Skills, Projects, Education, Contact, Footer)
│   ├── data/
│   │   └── site.ts      # Portfolio content, projects, skills & metadata
│   ├── layouts/
│   │   └── Layout.astro # Base HTML layout, SEO meta tags & theme script
│   ├── pages/
│   │   └── index.astro  # Main landing page
│   └── styles/
│       └── global.css   # Tailwind CSS & custom theme variables
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- **Node.js** `>= 22.12.0`
- **npm**

### Local Development

```sh
git clone https://github.com/aditakhbar/portofolio.git
cd portofolio
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts local dev server at `localhost:4321` |
| `npm run build` | Builds the production site to `./dist/` |
| `npm run preview` | Previews the production build locally |

## Customization

Edit `src/data/site.ts` to update personal info, skills, projects, education, and contact links without touching component markup.

## Contact

- **Email:** aditakhbar01@gmail.com
- **GitHub:** [github.com/aditakhbar](https://github.com/aditakhbar)
