# Project: AI Tech Course Recommendation System

## What This Is

A modern, portfolio-worthy AI-powered recommendation web application that suggests technology courses to users based on their skills and interests. It uses Content-Based Filtering with TF-IDF vectorization and Cosine Similarity on the backend (Flask/Python) and features a stunning, interactive glassmorphism dashboard on the frontend (HTML, CSS, JS, Chart.js) to display ranked recommendations with detailed match percentages.

## Core Value

Demonstrate machine learning concepts (text preprocessing, feature extraction with TF-IDF, vector space models, and similarity metrics) through a premium, production-ready interactive presentation layer.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **DATA-01**: Create a CSV dataset (`recommendation_engine/dataset.csv`) with 30-50 courses including title, tags, description, category, difficulty, rating, and duration.
- [ ] **ENG-01**: Implement the Content-Based Filtering engine (`recommendation_engine/recommender.py`) using `TfidfVectorizer` and `cosine_similarity`.
- [ ] **ENG-02**: Tokenize, lowercase, remove stop words, and build vector space models from course features (tags, description, category) and user interests.
- [ ] **ENG-03**: Calculate cosine similarity, rank recommendations by similarity score, and return top matches (percentage and reasoning) without duplicate entries.
- [ ] **BACK-01**: Set up a Flask backend (`app.py`) that initializes the recommender engine and serves the frontend dashboard.
- [ ] **BACK-02**: Implement a `POST /recommend` endpoint accepting user interests as JSON and returning a ranked list of recommended courses.
- [ ] **UI-01**: Build a premium, futuristic dark-mode dashboard (`templates/index.html`, `static/style.css`) using glassmorphism, glowing gradients, and smooth animations.
- [ ] **UI-02**: Implement a responsive tag-based selection interface allowing search, selection of pre-configured tags, and addition of custom user interests.
- [ ] **UI-03**: Render recommendation cards containing the course title, category, difficulty, match percentage, skill overlap, and recommendation reasoning.
- [ ] **UI-04**: Embed interactive visualizations using Chart.js (e.g. match percentage bar charts and skill distribution radar/pie charts).
- [ ] **UI-05**: Include premium details: loading typing animation, favorite/save course toggle, real-time recommendation updates, and search suggestions.
- [ ] **POL-01**: Document the system details, TF-IDF and Cosine Similarity mathematical concepts, and installation guide in `README.md`.

### Out of Scope

- Collaborative filtering or user-to-user recommendations (Content-Based Filtering only).
- User accounts, databases, or persistent database tables (CSV file storage and session-based caching/favorites only).
- Running external machine learning models (like LLMs or transformers) for semantic embeddings (rely on TF-IDF vectorization).

## Context

- **Subfolder**: The code files will be implemented inside the `recommendation_system/` subdirectory.
- **Audience**: Technical recruiters and interviewers looking for AI/ML engineering capability.
- **Libraries**: `scikit-learn`, `pandas`, `numpy`, `flask`.

## Constraints

- **Tech Stack**: Backend is Python/Flask, Frontend is HTML, CSS, JavaScript (no Tailwind/Bootstrap, vanilla CSS for maximum design control).
- **Architecture**: Core recommendation logic must run inside Python, utilizing Cosine Similarity and TF-IDF vectorization.
- **Visuals**: Premium glassmorphism dark-mode UI with dynamic interactive elements and animations.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Content-Based Filtering | Target of the PRD to recommend items based on user interest profiles and course features | Approved |
| TF-IDF Vectorization | Standard, robust technique for converting text documents into numerical vectors | Approved |
| Cosine Similarity | Standard metric to calculate the angle between vectors, measuring text similarity independently of length | Approved |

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
