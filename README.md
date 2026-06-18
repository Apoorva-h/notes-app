# Notes App with Tagging

A clean, fully functional note-taking app with tagging, search, and local persistence — built with React.

---

## Features

- **Create & edit notes** with a title and body text
- **Add tags** to notes (press Enter or comma to add, Backspace to remove last)
- **Search** across title, body, and tags in real time
- **Filter by tag** — click any tag in the sidebar to filter; click again to deselect
- **Persistent storage** — notes survive page refreshes via `localStorage`
- **Validation** — required title, character limits, duplicate tag prevention
- **Responsive grid** layout adapts to screen width

---

## Technology Stack

| Layer | Choice | Reason |
|---|---|---|
| UI framework | React 18 (Vite) | Fast dev setup, component model fits note cards well |
| State | `useState` + `useMemo` | No external state lib needed for this scope |
| Persistence | `localStorage` | Zero-dependency, works offline, no backend needed |
| Styling | Inline styles + CSS variables | Theme-aware (light/dark), no build step for CSS |
| Icons | Tabler Icons (CDN) | 5800+ outline icons, lightweight |

---

## Setup and Run

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/notes-app.git
cd notes-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Production build

```bash
npm run build
npm run preview
```

---

## Project Structure

```
notes-app/
├── src/
│   ├── App.jsx          # Main application (all components)
│   └── main.jsx         # React entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## Assumptions

1. **No backend required** — `localStorage` is sufficient for a personal notes app at this scale. A real deployment would replace this with a REST API or Firebase.
2. **Single user** — no auth layer; all notes belong to the current browser session.
3. **Tags are normalised** — lowercased, spaces converted to hyphens, max 30 characters.
4. **Note body is optional** — a title alone is a valid note (e.g. a quick reminder).
5. **Soft deletion** — deleting a note requires browser confirmation; there is no trash/undo yet.
6. **Content limit** — note body capped at 5,000 characters; titles at 100 characters.

---

## AI Tools — Development Note

This app was built using **Claude (Anthropic)** as the primary AI-assisted development tool throughout the entire session. Claude generated the initial component architecture, the tag colour-hashing function, form validation logic, and the localStorage persistence layer. It also handled the responsive CSS grid layout and the empty-state UX copy. Rather than writing boilerplate by hand, I described the desired behaviour in plain language ("tags should be colour-coded consistently, collapsible by click, and show a count") and iterated on the output, reviewing each section for correctness and adjusting edge cases like duplicate tags and Backspace-to-remove behaviour.

The main challenge was keeping the design intentional rather than generic — Claude's first pass on styling tended toward safe defaults (grey pills, blue buttons). Pushing for a distinctive tag colour palette derived from a hash of the tag name, and enforcing the no-gradient, flat-surface aesthetic, required a few revision rounds. The result is a component that feels cohesive and polished without relying on a UI kit, which was the target. All logic was reviewed manually before finalising; AI tooling accelerated scaffolding but human judgment drove the final decisions on UX, validation rules, and information hierarchy.

---


