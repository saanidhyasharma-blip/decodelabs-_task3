# Phase 2: Backend REST API - Context

**Gathered:** 2026-06-03
**Status:** Ready for planning
**Source:** PRD Express Path

<domain>
## Phase Boundary

This phase wraps the Python recommendation engine in a Flask REST API:
- Serve static UI assets and index template.
- Implement the `POST /recommend` route which accepts a JSON payload of interests and returns a list of recommended courses.
- Manage imports and initialize the CourseRecommender instance at server launch.
- Write the `requirements.txt` file listing standard python packages.

</domain>

<decisions>
## Implementation Decisions

### REST API Endpoints
- **GET /**
  - Description: Render the home dashboard layout.
  - Return: HTML content.
- **POST /recommend**
  - Description: Compute content-based recommendations.
  - Input JSON: `{"interests": ["python", "ai"], "top_n": 5}` (where `top_n` is optional and defaults to 5).
  - Output JSON:
    ```json
    {
      "recommendations": [
        {
          "title": "AI Bootcamp: Neural Networks & Deep Learning",
          "category": "AI",
          "difficulty": "Advanced",
          "rating": 4.9,
          "duration": "25 hours",
          "match_percentage": 0.48,
          "overlap_skills": ["python", "ai"],
          "recommendation_reason": "Excellent match for your interest in Python, Ai."
        }
      ]
    }
    ```
  - HTTP Status: 200 on success, 400 on malformed input, 500 on internal exception.

### Server Configuration
- Port: Default port `5000`
- Debug mode: Enabled in development, easily switchable.
- CORS: If necessary, support requests from outside. For now, since Flask serves frontend, CORS is not strictly required.
- Initialization: Instantiate `CourseRecommender` globally during `app.py` startup to avoid reload overhead on requests.

### Package List
- Create `recommendation_system/requirements.txt` listing:
  ```text
  flask
  pandas
  scikit-learn
  numpy
  ```

</decisions>

<canonical_refs>
## Canonical References

No external specs — requirements fully captured in decisions above.

</canonical_refs>

<deferred>
## Deferred Ideas

- Persistent database logging for recommended outputs (sessions or UI local storage will handle history/saved items).

</deferred>

---

*Phase: 02-backend-rest-api*
*Context gathered: 2026-06-03 via PRD Express Path*
