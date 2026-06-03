# Rule-Based AI Chatbot Project

## What This Is

A modern, beginner-friendly rule-based AI chatbot web application. It uses a Python Flask backend serving a responsive, futuristic frontend to provide interactive conversations with users based on predefined rules, control flows, and dictionaries, rather than machine learning models.

## Core Value

Demonstrate key programming concepts (control flow, dictionaries/hash maps, and API integration) in a polished, portfolio-ready internship submission.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Serve the chatbot frontend from a Flask backend (`BACK-01`)
- [ ] Normalize inputs (lowercase & strip) and route via dictionary-based engine (`BACK-02`)
- [ ] Accept chat queries at `POST /chat` and return response as JSON (`BACK-03`)
- [ ] Handle 20+ predefined responses for required chatbot commands (`BACK-04`)
- [ ] Support random response variations for greetings (`BACK-05`)
- [ ] Provide exit flow displaying "Goodbye! Have a great day!" on "bye" or "exit" (`BACK-06`)
- [ ] Render responsive mobile-friendly chat page layout (`UI-01`)
- [ ] Style with dark, futuristic glassmorphism AI theme and neon glowing accents (`UI-02`)
- [ ] Display chat bubbles (User on right, Bot on left) with avatars (`UI-03`)
- [ ] Include clear chat button, input bar, and send button (`UI-04`)
- [ ] Integrate clean Google Typography and scrollable area (`UI-05`)
- [ ] Handle input submission via send button and Enter key (`INT-01`)
- [ ] Store chat history temporarily in the DOM (`INT-02`)
- [ ] Auto-scroll to the bottom of the conversation (`INT-03`)
- [ ] Implement typing states and loading animations (`INT-04`)
- [ ] Clear chat list on button click (`INT-05`)
- [ ] Format and display messages with dynamic timestamps (`INT-06`)
- [ ] Add emoji support in responses (`POL-01`)
- [ ] Implement voice-like typing animation reveal effect (`POL-02`)
- [ ] Add loading indicators and animations on bot replies (`POL-03`)
- [ ] Provide a professional and elegant portfolio README (`POL-04`)

### Out of Scope

- Machine Learning or LLM APIs — the project requires strict rule-based logic.
- Persistent database storage (SQL/NoSQL) — history is stored temporarily on the client.
- User accounts and login — simplified for single-session use.

## Context

- **Timeline:** Greenfield internship project.
- **Audience:** Portfolio review and internship submission.
- **Language:** Python, JavaScript, HTML, CSS.

## Constraints

- **Tech Stack**: Flask backend, Vanilla JS, HTML, CSS. No Tailwind/Bootstrap unless requested (we'll use Vanilla CSS).
- **Structure**: Strict folder organization (`app.py`, `templates/index.html`, `static/style.css`, `static/script.js`).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Vanilla CSS styling | Allows maximum flexibility for the futuristic theme | — Pending |
| Flask JSON API | Standard way to decouple frontend and backend | — Pending |

---
## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check — still the right priority?
3. Audit Out of Scope — reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-03 after initialization*
