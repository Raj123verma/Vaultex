# Vaultex - Backup Dashboard

A modern, dark-themed backup management dashboard built with React and Vite. Monitor system health, manage backups, and recover data through an intuitive interface.

## Features

- **System Overview**: Real-time monitoring of active processes, storage usage, encryption status, and total backups
- **Backup Management**: View active backups with progress tracking, status indicators, and time estimates
- **Data Recovery**: Restore from backups using an intuitive recovery interface
- **Live Updates**: Automatic progress updates and system logs
- **Dark Mode UI**: Professional dark theme with smooth animations

## Tech Stack

- React 19.2
- Vite 7.3
- Lucide React (icons)
- CSS3 with custom properties

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the backup-dashboard directory:
```bash
cd backup-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
backup-dashboard/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Dashboard styles
│   ├── main.jsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
└── package.json         # Dependencies and scripts
```

## Features Overview

### System Health Page
- Active process monitoring
- Storage usage tracking
- Encryption status display
- Total backup count
- Real-time system logs

### Backups Page
- Active backup list with progress bars
- Status badges (encrypting, compressing)
- Size and time remaining information
- Start new backup functionality

### Recovery Page
- Backup path input
- Recovery initiation
- Live recovery logs
- Status tracking

## Customization

The dashboard uses CSS custom properties for easy theming. Edit `src/App.css` to customize colors:

```css
:root {
  --bg-dark: #020617;
  --bg-panel: #0f172a;
  --primary: #4f46e5;
  /* ... more variables */
}
```

## License

ISC
