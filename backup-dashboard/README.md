# React + Vite - Vaultex Dashboard

This is the Vaultex backup management dashboard built with React and Vite.

## Quick Start

```bash
npm install
npm run dev
```

## Features

- System health monitoring with real-time stats
- Active backup tracking with progress bars
- Data recovery interface
- Live system logs
- Dark mode UI

## Tech Stack

- React 19.2 with hooks (useState, useEffect)
- Vite 7.3 for fast development
- Lucide React for icons
- CSS3 with custom properties

## Project Structure

```
src/
├── App.jsx       # Main dashboard component with all features
├── App.css       # Complete dark theme styling
├── main.jsx      # React entry point
└── index.css     # Global base styles
```

## Available Scripts

- `npm run dev` - Start dev server (http://localhost:5173)
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Development Notes

The dashboard simulates backup operations with:
- Auto-updating progress bars (2-second intervals)
- Dynamic log generation
- Real-time status updates

For production use, integrate with actual backup APIs and file system operations.

