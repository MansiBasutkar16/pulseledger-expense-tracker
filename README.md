# 💰 PulseLedger — Expense Tracker

A clean, animated expense tracking dashboard built with React and Tailwind CSS. No backend — pure client-side state management, built to practice component architecture, derived state, and interactive data visualization in React.

## Features

- Add expenses with title, amount, and category
- Delete any expense instantly with smooth transitions
- Live running total
- Category-wise spend breakdown with animated progress bars
- Interactive donut chart visualizing spend distribution
- Subtle animated background with drifting gradient orbs
- Responsive, professional dashboard-style UI

## Tech Stack

- **React** (functional components + Hooks: `useState`)
- **Tailwind CSS** for styling and animation
- **SVG** for the custom donut chart
- No external state library — pure `useState` and array methods (`map`, `filter`, `reduce`)

## Concepts Practiced

- Controlled form inputs
- Derived state (totals computed from the expense list, not stored separately)
- List rendering with `.map()` and unique `key` props
- Conditional rendering
- Component-level state management
- Custom SVG data visualization
- CSS keyframe animations

## How to Run

```bash
npm install
npm run dev
```

## Possible Next Steps

- Persist expenses with localStorage or a backend (FastAPI/MongoDB)
- Add date filtering and monthly view
- Add a bar/line chart for spend trends over time

## Author

Mansi Basutkar — [GitHub](https://github.com/MansiBasutkar16) · [LinkedIn](https://linkedin.com/in/mansibasutkar)