# Adit Akhbar — Portfolio Website

Personal portfolio website for **Adit Akhbar**, a Software Engineering (RPL) student and Web Developer focused on PHP & Laravel.

## Tech Stack

- **Framework:** Astro
- **Styling:** Tailwind CSS
- **Language:** TypeScript

## Features

- Responsive layout for desktop and mobile
- Dark / Light theme toggle
- Centralized content configuration in `src/data/site.ts`
- Sections: Hero, About, Skills, Projects, Education & Certifications, and Contact

## Project Structure

```text
/
├── public/              # Static assets (favicon, cv.pdf)
├── src/
│   ├── components/      # UI sections (Hero, About, Skills, Projects, Education, Contact)
│   ├── data/
│   │   └── site.ts      # Portfolio content & metadata
│   ├── layouts/
│   │   └── Layout.astro # Base HTML layout & theme script
│   ├── pages/
│   │   └── index.astro  # Main landing page
│   └── styles/
│       └── global.css   # Tailwind CSS & custom theme variables
└── package.json
```

## Local Development

```sh
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Build

```sh
npm run build
npm run preview
```

## Contact

- **Email:** aditakhbar01@gmail.com
- **GitHub:** [github.com/aditakhbar](https://github.com/aditakhbar)
