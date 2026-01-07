# Maza's GymTracker (MGT)

An offline-first gym tracking web application built with Vite, React, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- 🏋️ **Workout Sessions**: Create and edit workout sessions with date, duration, feeling (1-5), and notes
- 📊 **Exercise Tracking**: Track strength exercises (sets, reps, weight) and cardio exercises (duration, distance)
- 📝 **Templates**: Create workout templates and start sessions from templates
- 📈 **Statistics**: View weekly session counts, tonnage, personal records (PRs), and cardio minutes
- 💾 **Offline-First**: All data stored locally using IndexedDB via Dexie - works completely offline
- 🌍 **Internationalization**: Finnish/English language toggle
- 🎨 **Multiple Themes**: Light, dark, 80s, and modern themes
- 📤 **Export/Import**: Backup your data as JSON or export sessions as CSV

## Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Dexie (IndexedDB wrapper)
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd gym-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### First Run

On first launch, the app will automatically seed 200 common exercises (strength and cardio) into the database. This happens in the background and you'll see a console message when it's complete.

## Project Structure

```
src/
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   └── ...          # Custom components
├── db/              # Database layer (Dexie)
│   ├── database.ts  # Database schema
│   ├── seed.ts      # Exercise seeding
│   └── helpers.ts   # CRUD helpers
├── hooks/           # Custom React hooks
├── lib/             # Utilities (i18n, themes, utils)
├── pages/           # Page components
├── types/           # TypeScript type definitions
└── data/            # Seed data
```

## Usage

### Creating a Session

1. Navigate to "Sessions" → "New Session"
2. Set the date, duration, feeling, and optional notes
3. Add exercises using the "Add Exercise" button
4. For strength exercises: add sets with reps and weight
5. For cardio exercises: set duration and optional distance
6. Save the session

### Creating Templates

1. Navigate to "Templates" → "New Template"
2. Enter a template name
3. Add exercises to the template
4. Save the template

You can also create a template from an existing session by clicking the template icon on any session card.

### Starting from Template

1. Go to "Templates"
2. Click "Start Session from Template" on any template
3. A new session will be created with all exercises from the template
4. Edit the session as needed and save

### Viewing Statistics

Navigate to "Stats" to view:
- Weekly session count
- Weekly tonnage (total weight lifted)
- Weekly cardio minutes
- Personal records (max weight and estimated 1RM per exercise)

### Exporting Data

Go to "Settings" to:
- Export a JSON backup of all your data
- Import a JSON backup (replaces all current data)
- Export sessions as CSV

## Data Storage

All data is stored locally in your browser's IndexedDB. No data is sent to any server - everything works completely offline.

## License

MIT
