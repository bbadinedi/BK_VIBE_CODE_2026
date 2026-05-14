# Project Blueprint

## Overview

A modern, responsive web application featuring a Day/Night UI and a Toto Random Number Generator. Built with framework-less HTML, CSS, and JavaScript, leveraging Web Standards.

## Current Features

*   **Day/Night UI:**
    *   Dynamic theme switching using CSS variables.
    *   Persistence using `localStorage`.
    *   Automatic system theme detection.
    *   Modern aesthetic with glassmorphism (header blur) and subtle noise textures.
*   **Toto Random Number Generator:**
    *   Generates 6 unique random numbers (1-49).
    *   Animated "pop-in" effect for generated numbers.
    *   Visually appealing card-based layout.

## Implementation Details

### `index.html`
*   Semantic layout with `<header>`, `<main>`, and `<section>`.
*   Custom SVG icons for theme switching.
*   Google Fonts integration (Inter).

### `style.css`
*   CSS Variables for easy theming.
*   Container queries and modern flexbox/grid layouts.
*   Transitions for all theme-sensitive properties.

### `main.js`
*   `ThemeManager` logic for theme persistence.
*   Set-based unique random number generation.
*   Staggered animation logic for the Toto display.

