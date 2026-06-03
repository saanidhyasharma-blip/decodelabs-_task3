# Phase 3: Interactive Dashboard UI & Visualizations - Context

**Gathered:** 2026-06-03
**Status:** Ready for planning
**Source:** PRD Express Path

<domain>
## Phase Boundary

This phase creates the user interface and charts:
- Build `templates/index.html` defining the grid layout.
- Write `static/style.css` implementing glassmorphism, dark themes, and glowing button styles.
- Develop `static/script.js` handling tag triggers, JSON POST calls, results rendering, favorites list caching, card animations, and Chart.js graphics.
- Integrate Chart.js via CDN for visualizations.

</domain>

<decisions>
## Implementation Decisions

### Design System & Theme
- **Fonts**: Outfit (headers) and Space Grotesk (body/stats) from Google Fonts.
- **Palette**:
  - Background: `#090D1A` to `#0E1428` linear gradient.
  - Card background: `rgba(20, 28, 54, 0.45)` with `backdrop-filter: blur(12px)`.
  - Borders: `1px solid rgba(255, 255, 255, 0.08)`.
  - Accents: Indigo (`#6366F1`), Cyan (`#06B6D4`), Purple (`#A855F7`), Gold (`#F59E0B` for ratings).
- **Animations**: Card entry fades with slide-up, button scale-up on hover, glowing drop-shadows on active states.

### Interactive Tags Interface
- **Predefined tags pool**: Python, Machine Learning, Web Development, Cloud, AI, Automation, Security, Data Science, Backend, React, Docker, Kubernetes, SQL, Devops, Hacking.
- **Tag Search**: Input box displays matching tags from the pool as the user types.
- **Custom tags**: Typing a keyword and pressing Enter adds a tag to the query array.
- **Tag management**: Add/remove tags dynamically triggers a backend API fetch immediately, keeping recommendations updated in real-time.

### Visualizations Section
- Renders two Chart.js widgets:
  1. **Course Match Scores (Bar Chart)**: Comparing match percentages of the top recommended courses.
  2. **Topic Distribution (Polar Area Chart)**: Visualizing the categories of recommended courses.
- Set up beautiful Chart.js options: dark-themed font colors, customized tooltip styling, and responsive layout.

### Recommendations Grid
- Cards feature:
  - Difficulty level badge (e.g. "Beginner" in green, "Intermediate" in blue, "Advanced" in purple).
  - Course title and description.
  - Rating stars and duration badge.
  - A match percentage bar indicator.
  - Interactive "Save Course" favorites toggle (persisting to local storage).
  - Highlighted "Skills Overlap" tag pills.
  - Recommendation reason bubble.

</decisions>

<canonical_refs>
## Canonical References

No external specs — requirements fully captured in decisions above.

</canonical_refs>

<deferred>
## Deferred Ideas

- Voice search (v2+ detail).
- AI chatbot helper (v2+ detail).

</deferred>

---

*Phase: 03-interactive-dashboard-ui-visualizations*
*Context gathered: 2026-06-03 via PRD Express Path*
