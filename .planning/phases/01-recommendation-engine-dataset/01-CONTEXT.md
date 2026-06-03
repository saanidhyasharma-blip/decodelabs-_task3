# Phase 1: Recommendation Engine & Dataset - Context

**Gathered:** 2026-06-03
**Status:** Ready for planning
**Source:** PRD Express Path (PRD provided by user)

<domain>
## Phase Boundary

This phase delivers the core machine learning and data assets for the recommendation engine:
- A CSV dataset containing 30-50 tech courses with fields: title, tags, description, category, difficulty, rating, and duration.
- A Python recommender module using scikit-learn's `TfidfVectorizer` and `cosine_similarity` to calculate recommendations.
- A test script to verify that the recommender module correctly yields ranked recommendations with match percentages and skill overlap logic.

</domain>

<decisions>
## Implementation Decisions

### Dataset Structure
- File path: `recommendation_system/recommendation_engine/dataset.csv`
- Format: CSV
- Columns: `title`, `tags`, `description`, `category`, `difficulty`, `rating`, `duration`
- Size: Exactly 40 diverse courses spanning Python, AI, Machine Learning, Web Development, Cloud, Automation, Data Science, Frontend, Backend.
- Each course description and tag set must be rich in keywords to support effective TF-IDF matching.

### Recommender Engine Logic
- File path: `recommendation_system/recommendation_engine/recommender.py`
- Preprocessing: Convert all text (user interests and course text) to lowercase, tokenize, and remove English stop words.
- TF-IDF Vectorization:
  - Vectorize courses by combining `tags`, `description`, `category`, and `title` into a single text document per course.
  - Instantiate `TfidfVectorizer(stop_words='english')` and fit it on the course documents.
- Cosine Similarity:
  - Convert user interests list into a single search query string (e.g. `["python", "ai", "cloud"]` -> `"python ai cloud"`).
  - Transform the user query using the fitted TF-IDF vectorizer to obtain the user profile vector.
  - Calculate `cosine_similarity` between the user vector and the course vectors.
- Ranking:
  - Rank courses by similarity score in descending order.
  - If a similarity score is > 0, return the course.
  - Handle empty inputs or no-match cases gracefully: if no interests are selected or all similarity scores are 0, return the top-rated courses in the dataset as default recommendations (with a clear indicator or 0% match).
  - Format match score as a percentage string (e.g., `96%`).
  - Calculate overlapping keywords between user interests and course tags/description to show "Skill Overlap".

### verification and testing
- Implement a test script `recommendation_system/test_recommender.py` to verify recommendation quality and ensure the calculations are mathematically correct.

### the agent's Discretion
- Custom tag weighting or category-based boosts can be added as heuristics if they improve recommendations.

</decisions>

<canonical_refs>
## Canonical References

No external specs — requirements fully captured in decisions above.

</canonical_refs>

<deferred>
## Deferred Ideas

- Collaborative filtering or user-based filtering (out of scope for v1).
- Dynamic online retraining (courses are static).

</deferred>

---

*Phase: 01-recommendation-engine-dataset*
*Context gathered: 2026-06-03 via PRD Express Path*
