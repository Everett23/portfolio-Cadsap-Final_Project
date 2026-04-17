# Portfolio Starter — React & Tailwind CSS

A professional portfolio starter project built with React 18 and Tailwind CSS.

## File structure

```
src/
├── components/
│   ├── AboutMe.js       ← Hero / intro section
│   ├── Education.js     ← Academic background (data array → mapped cards)
│   ├── Experience.js    ← Work history with timeline layout
│   ├── Skills.js        ← Skill badges grouped by category
│   └── Contact.js       ← Contact form with useState validation
├── App.js               ← Root component, navbar, dark mode toggle
├── index.js             ← React entry point
└── index.css            ← Tailwind directives
```

## Getting started

```bash
# 1. Rename the folder
mv portfolio YourLastName-Final_Project
cd YourLastName-Final_Project

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## Personalizing

Replace the placeholder content in each component:

| File | What to update |
|------|----------------|
| `AboutMe.js` | Your name, title, and bio |
| `Education.js` | The `EDUCATION` array |
| `Experience.js` | The `EXPERIENCES` array |
| `Skills.js` | The `SKILL_CATEGORIES` array |
| `Contact.js` | Your email, LinkedIn, and GitHub links |

## Deploying

### Vercel (easiest)
1. Push your code to a GitHub repo
2. Go to [vercel.com](https://vercel.com), import your repo
3. Click Deploy — done!

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com), connect your repo
3. Build command: `npm run build` | Publish directory: `build`

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/your-repo-name",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
Then run `npm run deploy`.

## Bonus challenges implemented

- [x] Dark mode toggle (React `useState` + Tailwind `dark:` classes)
- [ ] Responsive breakpoints — try adding `md:` and `lg:` prefixes for further polish
- [ ] Framer Motion animations — install `framer-motion` and wrap sections in `<motion.section>`
