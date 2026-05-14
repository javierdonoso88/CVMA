# CV — Miguel Ángel Gomez Moreno

Modern, animated CV web application built with React + Vite. Deployed on SAP BTP Cloud Foundry.

**Live:** https://cvma.cfapps.eu10.hana.ondemand.com

## Stack

- **React 19 + Vite 8** — SPA with fast HMR
- **Framer Motion** — scroll-triggered animations
- **lucide-react** — icon set
- **Inter** (Google Fonts) — typography
- **CF staticfile_buildpack** — zero-config static hosting

## Structure

```
src/
  components/     # Nav, Hero, About, Experience, Education, Skills, Contact
  data/cv.js      # All CV content in one place — edit here to update
  hooks/          # useScrollspy, useInView
```

## Local dev

```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy to CF

```bash
npm run build      # outputs to dist/
cf push            # uses manifest.yml → staticfile_buildpack
```

## Updating content

All CV data lives in [src/data/cv.js](src/data/cv.js). Edit the `cvData` object to update personal info, experience, education, skills, certifications, and languages. Then rebuild and redeploy.
