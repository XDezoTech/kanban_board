# Boardly — Project Management Kanban Board

A responsive Kanban board built with React + Vite. Manage tasks across workflow
columns with create/edit/delete, drag-and-drop, search, filters, and localStorage
persistence.

## Features
- Five workflow columns: Backlog → To Do → In Progress → Review → Done
- Create, edit, delete tasks (with confirmation)
- Drag-and-drop between columns and within a column
- Accessible "move to column" select on every card
- Search by title/description
- Filter by priority, assignee, due date
- Empty-column and no-results states
- Form validation with inline errors
- Persistence via localStorage
- Responsive: horizontal board on desktop, stacked on mobile

## Tech Stack
- React 18 + JavaScript
- Vite
- Context API for state
- @hello-pangea/dnd for drag-and-drop
- Plain CSS with CSS variables

## Setup
\`\`\`bash
npm install
npm run dev
\`\`\`

## Data Model
A board holds columns and a flat tasks array. Each task has a `status` field matching
a column id. Rendering per column filters that array.

## Decisions
- **Flat tasks array + status** keeps search/filter trivial and reordering simple.
- **Context** avoids prop-drilling the CRUD actions.
- **Drag-and-drop disabled while filtering** because indexes refer to the filtered list.
- **Accessible move select** on every card so keyboard users have a fallback.
- **Sanitization on load** prevents a corrupted localStorage entry from crashing the app.

## Known limitations
- Single board (multi-board is a bonus feature)
- No undo for deletion
- No backend / no authentication

## Live demo
[Add deployment URL here]