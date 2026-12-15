# TaskFlow – Smart Task & Productivity Manager

TaskFlow is a clean and responsive task manager built with **React** and **Vite**. It helps you plan your day, track your progress and stay on top of deadlines. All your data stays in your browser, so no sign-up is needed.

**Live demo:** [Add your Vercel link here](https://your-project.vercel.app)

## Features

- **Add, edit and delete tasks** with a title, priority, category and due date
- **Mark tasks as complete** and undo them any time
- **Dashboard statistics**: total, completed and pending tasks, plus a completion percentage
- **Daily progress bar** that updates as you finish tasks
- **Search** tasks by title
- **Sort** by date added, priority, due date or title (A-Z)
- **Overdue highlight**: tasks past their due date are marked in red
- **Filter pages**: Dashboard, My Tasks, Pending, Completed and Calendar
- **Clear completed** tasks in one click
- **Dark mode** with your choice remembered
- **Auto-save** using the browser's localStorage
- **Responsive design** that works on desktop, tablet and mobile

## Tech Stack

- [React](https://react.dev/) (hooks: `useState`, `useEffect`, `useMemo`)
- [Vite](https://vite.dev/)
- [lucide-react](https://lucide.dev/) for icons
- Plain CSS (no UI library)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Ankita-1234722/taskflow-manager.git

# 2. Go into the project folder
cd taskflow-manager/frontend

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the link shown in the terminal (usually `http://localhost:5173/`) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

## Project Structure

```
taskflow-manager/
└── frontend/
    ├── public/
    ├── src/
    │   ├── App.jsx      # Main component with all the app logic
    │   ├── App.css      # Styles (including dark mode)
    │   ├── index.css    # Global styles
    │   └── main.jsx     # Entry point
    ├── index.html
    └── package.json
```

## How It Works

- Tasks are stored as an array in React state and saved to `localStorage` every time they change.
- The task list is filtered and sorted with `useMemo`, so it only recalculates when needed.
- A task is marked overdue when its due date is earlier than today and it is not completed.
- The selected theme is stored in `localStorage` and applied with a `data-theme` attribute on the page.

## Note

Tasks are saved only in the browser you use. Opening the app on another device or browser will show a fresh list.

## Future Improvements

- Calendar view for due dates
- Undo option after deleting a task
- Subtasks and notes
- User login and a backend (Node.js and MongoDB) to sync tasks across devices

## Author

Built by **Ankita** — [GitHub](https://github.com/Ankita-1234722)
