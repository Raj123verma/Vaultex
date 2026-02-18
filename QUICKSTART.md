# Quick Start Guide

## Installation & Setup

1. Install dependencies:
```bash
cd backup-dashboard
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

## Alternative: Run from root

From the project root directory:
```bash
npm run dev
```

## What You'll See

The dashboard opens with three main sections:

1. **System Health** (default page)
   - View active processes, storage usage, encryption status
   - Monitor system logs in real-time

2. **Backups**
   - See active backup operations with progress bars
   - Click "Start Backup" to simulate a new backup
   - Watch progress update automatically

3. **Recovery**
   - Enter a backup path to restore
   - View recovery logs and status

## Features to Try

- Navigate between pages using the sidebar
- Click "Start Backup" on the Backups page to add a new backup
- Watch the progress bars update automatically
- Enter a path on the Recovery page and click "Recover"
- Observe the live system logs updating

## Building for Production

```bash
npm run build
```

The optimized build will be in `backup-dashboard/dist/`

## Preview Production Build

```bash
npm run preview
```
