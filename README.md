# Anneau Landing Page

A modern, responsive landing page for Anneau - a powerful app switcher for macOS.

## Tech Stack

- **Next.js 15** - React framework with App Router
- **Tailwind CSS** - Utility-first CSS framework
- **TypeScript** - Type-safe development
- **Heroicons** - Beautiful hand-crafted SVG icons

## Features

- ✨ Modern gradient design with glass morphism effects
- 📱 Fully responsive (mobile, tablet, desktop)
- 🎨 8 feature cards with hover animations
- 🎥 Video demo section (placeholder)
- ⚡ Lightning-fast performance
- 🌙 Clean, minimal design following the Minimalist Modern design system

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Build

```bash
# Production build
npm run build

# Start production server
npm start
```

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

This is a standard Next.js application and can be deployed to:
- Netlify
- AWS Amplify
- Railway
- Any platform supporting Node.js

## Customization

### Update Content

Edit `/app/page.tsx` to update:
- Hero section text
- Feature descriptions
- CTA buttons
- Footer links

### Update Styling

Edit `/app/globals.css` or modify Tailwind classes in components.

### Add Video Demo

Place your demo video as `/public/demo.mp4` (currently using placeholder).

## Project Structure

```
anneau-landing/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Main landing page
│   └── globals.css     # Global styles
├── public/
│   └── anneau-icon.png # App icon
└── package.json
```

## License

GPL-3.0 License - Same as the main Anneau project.

---

Made with ❤️ for the Anneau project by [Helson Lin](https://github.com/helson-lin)
