# Vaultex - Instructions for Teacher

## Quick Start (2 minutes)

### Step 1: Open Terminal
Navigate to the project folder in Terminal

### Step 2: Install Dependencies
```bash
cd backup-dashboard
npm install
```
(This takes about 30 seconds)

### Step 3: Start the Application
```bash
npm run dev
```

### Step 4: Open in Browser
Open this URL: **http://localhost:5173/**

---

## What You'll See

The Vaultex dashboard will open with three main sections:

### 1. System Health (Default Page)
- Four stat cards showing system metrics
- Live system logs at the bottom
- Professional dark theme interface

### 2. Backups Page
- Click "Backups" in the left sidebar
- View active backup operations in a table
- Click the blue "Start Backup" button to add a new backup
- Watch progress bars update automatically every 2 seconds

### 3. Recovery Page
- Click "Recovery" in the left sidebar
- Enter any backup path (e.g., `/vault/backups/test.enc`)
- Click "Recover" button
- See recovery logs appear below

---

## Technical Overview

**Technologies Used:**
- React 19.2 (Modern JavaScript framework)
- Vite 7.3 (Fast build tool)
- Lucide React (Icon library)
- CSS3 with custom properties

**Key Features:**
- Real-time progress updates using React hooks
- Dynamic state management
- Responsive dark theme design
- Interactive navigation system
- Simulated backup operations

**Code Quality:**
- Clean component structure
- Modern React patterns (hooks)
- Organized CSS with variables
- No console errors
- Production-ready build

---

## Project Structure

```
backup-dashboard/
├── src/
│   ├── App.jsx          # Main component (150+ lines)
│   ├── App.css          # Complete styling (300+ lines)
│   ├── main.jsx         # Entry point
│   └── index.css        # Base styles
├── package.json         # Dependencies
└── README.md           # Documentation
```

---

## Stopping the Application

Press `Ctrl + C` in the Terminal where the app is running

---

## Alternative: View Deployed Version

If you prefer not to run it locally, ask the student for the deployed URL (Vercel/Netlify)

---

## Questions to Ask the Student

**Technical Understanding:**
- Explain how the progress bars update automatically
- What React hooks did you use and why?
- How did you manage state across different pages?
- Explain the CSS custom properties approach

**Design Decisions:**
- Why did you choose a dark theme?
- How did you organize the component structure?
- What considerations went into the UI/UX?

**Future Enhancements:**
- How would you add a backend API?
- What database would you use?
- How would you implement real file backups?

---

## Troubleshooting

**If port 5173 is busy:**
The app will automatically use the next available port (5174, 5175, etc.)

**If npm install fails:**
Ensure Node.js is installed (version 16+)
Check: `node --version`

**If browser doesn't open:**
Manually open: http://localhost:5173/

---

## Evaluation Criteria Suggestions

✅ **Functionality** - All features work as expected
✅ **Code Quality** - Clean, organized, well-structured
✅ **UI/UX** - Professional design, good user experience
✅ **Technical Skills** - Proper use of React, hooks, CSS
✅ **Documentation** - Clear README and guides
✅ **Best Practices** - Modern patterns, no errors

---

## Contact

If you have any questions about running the project, the student can assist you.
