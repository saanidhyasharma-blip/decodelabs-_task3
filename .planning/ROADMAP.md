# Roadmap: Rule-Based AI Chatbot Project

**Version:** 1.0
**Milestone:** v1.0 — Initial Chatbot Build
**Phases:** 4
**Deadline:** 2026-06-10

## Phase Overview

| # | Phase | Goal | Requirements | Success Criteria |
|---|-------|------|--------------|------------------|
| 1 | Backend Setup & Response Engine | Setup Flask server and dict-based chatbot logic | BACK-01 to BACK-06 | 3 |
| 2 | Core Chat Interface | Build futuristic HTML structure and CSS style | UI-01 to UI-05 | 3 |
| 3 | JavaScript Interaction Logic | Code message sending, UI updates, and scroll logic | INT-01, INT-02, INT-03, INT-05, INT-06 | 3 |
| 4 | Advanced Polish & Animations | Implement typing effects, loading state, bot avatar, README | INT-04, POL-01 to POL-04 | 4 |

## Phase Details

### Phase 1: Backend Setup & Response Engine
**Goal:** Initialize Flask environment in the `chatbot/` folder, define the core rule-based dictionary with 20+ predefined responses, and write the `/chat` route.
**Requirements:** BACK-01, BACK-02, BACK-03, BACK-04, BACK-05, BACK-06
**UI hint:** no
**Success criteria:**
1. Flask server starts successfully and is accessible on `http://127.0.0.1:5000/`.
2. `/chat` route returns valid JSON response mapping inputs to dictionary values.
3. Chatbot handles the "bye" and "exit" commands by returning the termination response.

### Phase 2: Core Chat Interface
**Goal:** Create a modern layout using HTML5 and Vanilla CSS with a dark futuristic glassmorphism theme, rounded chat bubbles, and a responsive layout.
**Requirements:** UI-01, UI-02, UI-03, UI-04, UI-05
**Depends on:** Phase 1
**UI hint:** yes
**Success criteria:**
1. HTML file defines all structural components (sidebar, header, chat area, message container, footer input area, clear chat button).
2. CSS style creates glassmorphism look (translucent backdrops, gradients, neon glow shadows, rounded bubbles).
3. Layout is completely responsive on mobile viewports.

### Phase 3: JavaScript Interaction Logic
**Goal:** Write client-side JS script to handle inputs from the input bar (via button click and Enter key), perform API requests to Flask, update the UI dynamically, format timestamps, and scroll the chat view.
**Requirements:** INT-01, INT-02, INT-03, INT-05, INT-06
**Depends on:** Phase 2
**UI hint:** yes
**Success criteria:**
1. Messages are appended to the container upon sending, showing user message on right with timestamp.
2. Enter key submits message. Clear button removes all messages from screen.
3. Chat container automatically scrolls to the bottom when new messages are added.

### Phase 4: Advanced Polish & Animations
**Goal:** Enhance the UX with typing animation dots, a character-by-character voice typing output reveal, emoji responses, loading indicators, bot avatar, and documentation.
**Requirements:** INT-04, POL-01, POL-02, POL-03, POL-04
**Depends on:** Phase 3
**UI hint:** yes
**Success criteria:**
1. Bot avatar and custom typing indicators animate while message is loading.
2. Bot replies fade-in and reveal character-by-character for a more humanized, high-end feel.
3. Clean, professional, and detailed README.md file documents installation and functionality.

---
*Roadmap created: 2026-06-03*
*Last updated: 2026-06-03 after initial creation*
