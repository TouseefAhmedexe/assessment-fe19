# FE19 - Class Component Advanced Concepts, Refs, and Error Boundaries.

## Task Overview

This task covers advanced Class Component patterns used in legacy React applications. The goal is to build an interactive Employee Dashboard that demonstrates Refs, Error Boundaries, Higher-Order Components (HOCs), and Render Props — all using Class Components.

The topics covered in this task are:

- Class Component Refs using `createRef` and callback refs
- Forwarding refs overview
- Error Boundaries with `getDerivedStateFromError` and `componentDidCatch`
- Error fallback UI and handling rendering errors
- Higher-Order Components (HOCs) — introduction and reusing logic
- Passing props through HOCs
- Render Props pattern
- Component composition
- Differences between HOCs and Render Props
- Legacy React code organization and project structure

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React 18 | UI library |
| JavaScript (ES6+) | Programming language |
| Class Components | All components are written as class components |
| Create React App | Project scaffolding and dev server |
| CSS | Styling (no external CSS library used) |
| Git | Version control |

---

## File Structure

```
assessment-fe19/
│
├── public/
│   └── index.html                  Entry HTML file
│
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.js        Error Boundary using getDerivedStateFromError and componentDidCatch
│   │   ├── EmployeeDashboard.js    Sortable table with createRef for input focus, add and delete employees
│   │   ├── EmployeeCard.js         Expandable card with avatar initials and status badge
│   │   ├── BrokenEmployee.js       Component that throws intentionally to demo Error Boundary
│   │   └── AddEmployeeForm.js      Modal form with createRef for auto-focus and input validation
│   │
│   ├── hoc/
│   │   └── withLogger.js           HOC that logs mount, update and unmount with all props passed through
│   │
│   ├── renderProps/
│   │   └── EmployeeFilter.js       Render Props component for filtering employees by department
│   │
│   ├── App.js                      Root class component with 4 tabs wiring all features together
│   ├── App.css                     All styles for the application
│   └── index.js                    React DOM entry point
│
├── docs/
│   ├── hoc-vs-render-props.md      Differences between HOC and Render Props patterns
│   └── class-refs.md               How Class Component refs work and how Error Boundaries differ from try/catch
│
├── package.json
└── README.md
```

---

## Features

**Dashboard tab**
- Stats bar showing total, active, on-leave and inactive employee counts — updates live on add or delete
- Sortable table — click any column header to sort ascending or descending
- Search bar with `createRef` — auto-focused on mount, searches across name, department and status
- Click a row to highlight it and view a summary below the table
- Delete button on each row
- Add Employee button opens a modal form

**Cards (HOC) tab**
- Every card is wrapped by the `withLogger` HOC
- HOC logs component name, props on mount, props on update and unmount to the browser console
- All original props are passed through using `{...this.props}`
- Click a card to expand and see salary, joining date and employee ID

**Filter (Render Props) tab**
- Department chip buttons each showing a live count
- `EmployeeFilter` manages filter state internally and passes filtered data via a `render` prop
- The parent decides how to display the results — the render prop pattern is fully visible

**Error Boundary tab**
- Break Component button throws a render error inside `BrokenEmployee`
- `ErrorBoundary` catches it using `getDerivedStateFromError` and shows a styled fallback UI
- Try Again button inside the fallback resets the boundary and recovers the component
- Every caught error is appended to a live Error Log panel with a timestamp

---

## How to Run

**1. Clone the repository**
```
git clone https://github.com/your-username/assessment-fe19.git
cd assessment-fe19
```

**2. Install dependencies**
```
npm install
```

**3. Start the development server**
```
npm start
```

The app opens at `http://localhost:3000`

**4. Build for production (optional)**
```
npm run build
```

---

## Concepts Documented

- `docs/hoc-vs-render-props.md` — side-by-side comparison of HOC and Render Props including a differences table
- `docs/class-refs.md` — how `createRef`, callback refs and forwarding refs work, and why Error Boundaries are needed where try/catch falls short
