# Chitlang Banda - React Website

A beautiful, responsive React website for **Chitlang Banda** tourism featuring daily routine, hotel search, news updates, and top attractions.

## Features

- Daily Routine of Chitlang Banda (6 time blocks)
- Hotel Search & Filter (Budget / Mid-Range / Luxury)
- Latest News & Updates with modal details
- Top Attractions with image cards
- Contact Form
- Fully Responsive Design
- Smooth Scroll Animations

## Tech Stack

- React 18 + Vite
- react-icons
- CSS3 (no external UI framework needed)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

## Deploy to Vercel (Free)

### Option 1: GitHub + Vercel Dashboard (Recommended)

1. Create a new repository on GitHub
2. Push this code to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/chitlang-banda.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) and sign up/login with GitHub
4. Click **"Add New Project"**
5. Import your `chitlang-banda` repository
6. Framework Preset: Select **Vite**
7. Click **Deploy**
8. Your site will be live at `https://chitlang-banda.vercel.app`

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and your site will be deployed instantly
```

### Option 3: Drag & Drop (No GitHub needed)

1. Run `npm run build`
2. Go to [vercel.com/new](https://vercel.com/new)
3. Select **"Import Git Repository"** or use Vercel CLI
4. Or use [Netlify Drop](https://app.netlify.com/drop) — just drag the `dist/` folder

## Project Structure

```
chitlang-banda-react/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Routine.jsx
│   │   ├── Hotels.jsx
│   │   ├── News.jsx
│   │   ├── Attractions.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── Modal.jsx
│   ├── data/
│   │   └── data.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Data Sources

- Hotel information sourced from Nepal Tourism Board and local listings
- News based on recent Chitlang developments (2026)
- Historical data from archaeological surveys

## License

MIT — Free to use and modify.
