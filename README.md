# Camb React Project

A React application with a custom color palette.

## Color Palette

This project uses five main color schemes:

### Electric Violet
- Primary purple/violet colors ranging from light (#F4F0FF) to dark (#2E0077)
- Main accent: #873FFF (500)

### Spring Green
- Fresh green colors ranging from light (#EDFFF7) to dark (#003720)
- Main accent: #00E887 (500)

### Radical Red
- Bold red/pink colors ranging from light (#FFF0F2) to dark (#50011D)
- Main accent: #FFIE58 (500)

### Dodger Blue
- Bright blue colors ranging from light (#EDFCFF) to dark (#0E3A5D)
- Main accent: #1EC4FF (500)

### Shark (Grays)
- Neutral gray colors ranging from light (#F6F6F6) to dark (#1E1E1E)
- Main accent: #6D6D6D (500)

## Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Using Colors

### In JavaScript/JSX
```javascript
import { colors, getColor } from './colors'

// Access specific color
const primaryColor = colors.electricViolet[500]

// Or use helper function
const accentColor = getColor('springGreen', 600)
```

### In CSS
```css
/* Use CSS variables */
.my-element {
  background-color: var(--electric-violet-500);
  color: var(--shark-50);
}
```

## Project Structure
```
camb/
├── src/
│   ├── App.jsx          # Main App component
│   ├── App.css          # App styles
│   ├── main.jsx         # Entry point
│   ├── index.css        # Global styles with CSS variables
│   └── colors.js        # Color palette configuration
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies
```

