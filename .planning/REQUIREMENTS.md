# Requirements: AI Tech Course Recommendation System

**Defined:** 2026-06-03
**Core Value:** Provide high-quality course recommendations by representing interests and courses as TF-IDF vectors and ranking them using cosine similarity.

## v1 Requirements

### Dataset
- [ ] **DATA-01**: Create a structured recommendation dataset containing 30-50 courses under `recommendation_engine/dataset.csv` with columns: title, tags, description, category, difficulty, rating, and duration.

### Recommendation Engine
- [ ] **ENG-01**: Implement the Content-Based Filtering recommendation logic using `TfidfVectorizer` and `cosine_similarity` in `recommendation_engine/recommender.py`.
- [ ] **ENG-02**: Tokenize, lowercase, filter stop words, and build numerical vectors from course tags and user interests profile.
- [ ] **ENG-03**: Calculate cosine similarity, rank recommendations by similarity score, and return top 5/10 matches, returning match percentages and skill overlap logic without duplicate entries.

### Backend REST API
- [ ] **BACK-01**: Set up a Flask backend in `app.py` that loads the recommendation engine and serves static assets.
- [ ] **BACK-02**: Implement a `POST /recommend` endpoint that accepts user interests as JSON and returns ranked courses with similarity percentages.

### User Interface Dashboard
- [ ] **UI-01**: Design a futuristic glassmorphism dark-mode UI layout with glowing gradient accents, smooth transitions, and responsive structure.
- [ ] **UI-02**: Implement a dynamic user interest input system allowing tag selection, search auto-suggestions, and custom tag creation.
- [ ] **UI-03**: Render recommendation output cards showing the course details, difficulty, duration, match score percentage, overlapping keywords, and recommendation reasons.
- [ ] **UI-04**: Embed interactive data visualizations using Chart.js, rendering match percentage bar charts and interest distribution charts.
- [ ] **UI-05**: Include UX details: typing typing animations, favorite/save course toggles, and clean loading state overlays.

### Documentation & Packaging
- [ ] **POL-01**: Provide a professional README.md with mathematical explanations (TF-IDF, Cosine Similarity equations), setup steps, and project architecture details.

## v2 Requirements

### User Profiles & Accounts
- **PROF-01**: Persistent user authentication and profile storage.
- **PROF-02**: Historical user preference tracking and historical recommendations.

### Advanced NLP
- **NLP-01**: Semantic embeddings using SentenceTransformers (LLM embeddings) instead of standard TF-IDF.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Collaborative Filtering | The project is explicitly focused on Content-Based Filtering. Collaborative filtering requires multiple active users' feedback. |
| Database Storage | Simple CSV-based storage is requested for portfolio-ready transparency, avoiding complex SQL/NoSQL setup. |
| Model Retraining | Courses are static; dynamic model fitting of TF-IDF is done per request or cached, no persistent retraining pipeline is required. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DATA-01     | Phase 1 | Pending |
| ENG-01      | Phase 1 | Pending |
| ENG-02      | Phase 1 | Pending |
| ENG-03      | Phase 1 | Pending |
| BACK-01     | Phase 2 | Pending |
| BACK-02     | Phase 2 | Pending |
| UI-01       | Phase 3 | Pending |
| UI-02       | Phase 3 | Pending |
| UI-03       | Phase 3 | Pending |
| UI-04       | Phase 3 | Pending |
| UI-05       | Phase 3 | Pending |
| POL-01      | Phase 4 | Pending |

**Coverage:**
- v1 requirements: 12 total
- Mapped to phases: 12
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-03*
*Last updated: 2026-06-03 after initial definition*
