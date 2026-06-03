# Roadmap: AI Tech Course Recommendation System

## Overview

This roadmap defines the implementation path for the AI Course Recommendation System. The project begins with establishing the core dataset and content-based recommendation logic using TF-IDF and Cosine Similarity. We then wrap this engine in a Flask backend REST API, build a futuristic glassmorphic UI frontend, and finish with animations, visualizations using Chart.js, and thorough documentation.

## Phases

- [x] **Phase 1: Recommendation Engine & Dataset** - Build the course CSV dataset and TF-IDF recommender script
- [x] **Phase 2: Backend REST API** - Construct the Flask server and configure the recommendation endpoints
- [x] **Phase 3: Interactive Dashboard UI & Visualizations** - Create the futuristic frontend with interest selector and Chart.js plots
- [x] **Phase 4: Polish & Documentation** - Code cleanup, advanced UX features, and technical README documentation

## Phase Details

### Phase 1: Recommendation Engine & Dataset
**Goal**: Build the complete text vectorization and cosine similarity recommendation logic using pandas and scikit-learn.
**Depends on**: Nothing
**Requirements**: `DATA-01`, `ENG-01`, `ENG-02`, `ENG-03`
**Success Criteria**:
  1. A structured CSV dataset with 30-50 courses containing title, tags, description, category, difficulty, rating, and duration exists.
  2. `recommender.py` successfully parses course data, performs tokenization/vectorization, and calculates cosine similarity.
  3. Recommendation output is correctly ranked, containing no duplicates, and returning proper match percentages.
**Plans**: 1 plan

Plans:
- [x] 01-01: Build dataset CSV and recommendation engine logic

### Phase 2: Backend REST API
**Goal**: Set up the Flask server to host recommendation endpoints.
**Depends on**: Phase 1
**Requirements**: `BACK-01`, `BACK-02`
**Success Criteria**:
  1. Flask server runs on port 5000 and correctly manages routes and templates.
  2. `POST /recommend` receives array of user interests as JSON and responds with ranked course matches and scores.
**Plans**: 1 plan

Plans:
- [x] 02-01: Build Flask backend and API routing

### Phase 3: Interactive Dashboard UI & Visualizations
**Goal**: Build a stunning, portfolio-ready interactive user interface with dynamic visualizations.
**Depends on**: Phase 2
**Requirements**: `UI-01`, `UI-02`, `UI-03`, `UI-04`, `UI-05`
**Success Criteria**:
  1. Frontend dashboard features a premium, responsive glassmorphism dark-theme with clean Google Fonts.
  2. User can search, select tags, and enter custom skills dynamically.
  3. Results display ranked cards with match details, progress bars, and overlapping skills.
  4. Chart.js visualizes similarity scores and skill distributions dynamically.
**Plans**: 1 plan

Plans:
- [x] 03-01: Implement futuristic UI dashboard and Chart.js visualizations

### Phase 4: Polish & Documentation
**Goal**: Wrap up the project with UI animations, favorites tracking, and developer-friendly documentation.
**Depends on**: Phase 3
**Requirements**: `POL-01`
**Success Criteria**:
  1. Code contains clean, beginner-friendly comments and robust error handling.
  2. Premium features (favorites list, search suggestions, typing animations) are fully operational.
  3. README.md is formatted professionally, showing math formulas for TF-IDF/Cosine Similarity, execution guide, and flowcharts.
**Plans**: 1 plan

Plans:
- [x] 04-01: Refine UX, finalize code quality, and create README

## Progress

**Execution Order:**
Phases execute in numeric order: 1 → 2 → 3 → 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Recommendation Engine & Dataset | 1/1 | Complete | 2026-06-03 |
| 2. Backend REST API | 1/1 | Complete | 2026-06-03 |
| 3. Interactive Dashboard UI & Visualizations | 1/1 | Complete | 2026-06-03 |
| 4. Polish & Documentation | 1/1 | Complete | 2026-06-03 |
