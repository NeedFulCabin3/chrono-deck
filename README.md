# Chrono Deck

A web dashboard that couples a real-time system clock with a high-precision stopwatch and dynamic lap recorder.

## Overview

Most basic timer implementations fail because JavaScript intervals drift over long periods. `chrono-deck` addresses timing accuracy by calculating offset gaps against system-level timestamps using `Date.now()`. The layout gives you immediate access to active temporal data in a single view without external assets.

## How It Works

1. **Clock Loop:** Triggers every 1000ms via `setInterval` to read `Date()` and refresh time displays.
2. **Stopwatch Calculation:** Instead of incrementing a counter variable, the application captures `startTime = Date.now() - elapsedTime` on launch. Subsequent updates calculate the absolute elapsed time directly against system time.
3. **Lap Management:** Appends running time snapshots as DOM elements to an auto-scrolling container while state controls enforce valid operational transitions (e.g., disabling lap recording when paused).

## Key Features

* Real-time local date and clock updates.
* High-frequency stopwatch refresh rate (10ms) rendering centisecond precision.
* Delta-calculated time retention preventing interval delay drift.
* Dynamic lap recording with auto-scrolling log list.
* Context-aware control state toggles (Start/Stop/Reset/Lap).

## Tech Stack Breakdown

* **HTML5:** Semantic structural nodes for layout sections.
* **CSS3:** Custom properties, dark theme palette, Flexbox alignment, and styled scrollbars.
* **JavaScript (ES6+):** Vanilla DOM interaction, interval loop scheduling, and timestamp arithmetic.

## Prerequisites & Web-Based Quick Start

You don't need a local development setup or terminal to run or edit this project.

### Method 1: GitHub Codespaces (Browser IDE)

1. Click the **Code** button at the top right of this repository.
2. Select the **Codespaces** tab and click **Create codespace on main**.
3. Once the web-based VS Code environment loads, right-click `index.html` and select **Open with Live Server** (or use the built-in browser preview).

### Method 2: GitHub Pages Deployment

1. Go to repository **Settings** -> **Pages**.
2. Under **Build and deployment**, set the **Source** to `Deploy from a branch`.
3. Select `main` branch and `/ (root)` directory, then hit **Save**.
4. Access your live app URL provided by GitHub within a minute.

## Repository Structure

```text
chrono-deck/
├── .github/
│   └── workflows/
│       └── main.yml        # Workflow to validate HTML/CSS markup integrity
├── .gitignore               # Standard ignore patterns for OS/editor metadata
├── index.html               # Main structure and UI layout
├── script.js                # Core time tracking logic and DOM handler
├── style.css                # Visual theme styling and element layouts
└── LICENSE                  # MIT License details
```

## RoadMap

[ ] Add keyboard shortcuts (Space to Start/Stop, L for Laps).

[ ] Store current laps to localStorage to survive page reloads.

[ ] Add sound effect triggers for lap capture events.

```"Time is an illusion. Timing is an art."```
