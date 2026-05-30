# Dipak Kumar Mallah — Portfolio

> Interactive portfolio of Dipak Kumar Mallah, FEA & Simulation Engineer at HD Hyundai Heavy Industries.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Deploy to Vercel

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel will auto-detect Next.js and deploy
4. No environment variables needed — it just works!

OR deploy via CLI:

```bash
npx vercel
```

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Dark theme + custom animations
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Main page assembling all sections
├── components/
│   ├── HeroSection.tsx      # Hero with 3D floating profile photo
│   ├── ExperienceTimeline.tsx # Interactive expandable timeline
│   ├── TechnicalToolkit.tsx  # Skills with animated progress bars
│   ├── SimulationLab.tsx     # Tab wrapper for 3 projects
│   ├── EducationSection.tsx  # Education cards + certifications
│   ├── Navbar.tsx            # Sticky nav with active section tracking
│   ├── Footer.tsx            # Contact info + social links
│   ├── simulation/
│   │   ├── LaserHardeningTab.tsx   # Interactive laser sim with Recharts
│   │   ├── BallisticImpactTab.tsx  # SVG ballistic visualization
│   │   └── HyperMeshTerminalTab.tsx # Mock TCL terminal
│   └── ui/                  # shadcn/ui components
└── public/
    ├── profile-nobg.png     # Profile photo (transparent background)
    ├── logo.svg             # Favicon
    └── robots.txt
```

## License

MIT
