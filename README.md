# FocusList — Vanilla JavaScript To-Do App

A focused, responsive to-do list built for **Task 2: Build a To-Do List Web App** in the Elevate Labs Web Development Internship.

## Features

- Add tasks with a form and instant DOM updates
- Mark tasks complete with a toggle button
- Delete individual tasks
- Filter by all, active, or completed tasks
- Clear all completed tasks
- Progress bar and task counters
- Local storage persistence between browser sessions
- Responsive layout for desktop and mobile screens
- Keyboard-friendly controls with accessible labels and live updates

## Run locally

No dependencies or paid tools are required. Open `index.html` directly in a browser, use VS Code Live Server, or run:

```bash
python3 -m http.server 3000
```

Then visit `http://localhost:3000`.

## Files

- `index.html` — semantic app structure and accessible controls
- `style.css` — responsive visual design and component styles
- `app.js` — task state, DOM rendering, event delegation, filters, and local storage
- `public/manus-routes.json` — root route manifest

## Concepts demonstrated

DOM manipulation · event listeners · event delegation · `preventDefault()` · `const` and `let` · arrow functions · class toggling · arrays · local storage · responsive CSS
