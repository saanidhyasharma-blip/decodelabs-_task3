# Roadmap

## Milestone: v1.0 — Initial Iris Flower Predictor Release

| Phase | Name | Goal | Requirements | Success Criteria |
|---|---|---|---|---|
| 1 | Machine Learning Pipeline | Preprocess data, train KNN model, export serialized model, and generate evaluation plots | `ML-01`, `ML-02`, `ML-03`, `ML-04` | 3 success criteria |
| 2 | Backend REST API | Implement Flask backend, loading the serialized model to expose `/predict` endpoint | `BACK-01`, `BACK-02`, `BACK-03` | 2 success criteria |
| 3 | Modern UI Dashboard | Build futuristic dark-mode UI with glassmorphism, input sliders, prediction reveal, and interactive plots | `UI-01`, `UI-02`, `UI-03`, `UI-04`, `UI-05` | 4 success criteria |
| 4 | Polish & Documentation | Final code cleanup, styling polish, and generation of a professional README.md | `POL-01` | 2 success criteria |

---

## Phase Details

### Phase 1: Machine Learning Pipeline
- **Goal**: Implement the complete data preprocessing, training, and evaluation workflow.
- **Requirements**: `ML-01`, `ML-02`, `ML-03`, `ML-04`
- **Success Criteria**:
  1. `train_model.py` runs successfully, shuffling and splitting Scikit-learn's Iris dataset (80/20 split).
  2. Model persists `iris_model.pkl` and `scaler.pkl` in the `model/` directory.
  3. Evaluation metrics (accuracy, precision, recall, f1) are printed and confusion matrix heatmap and dataset scatter plots are saved under `static/images/` or `model/`.

### Phase 2: Backend REST API
- **Goal**: Set up the Flask server to host the ML prediction endpoints.
- **Requirements**: `BACK-01`, `BACK-02`, `BACK-03`
- **Success Criteria**:
  1. Flask server runs on port 5000 and serves static templates.
  2. `POST /predict` accepts Iris feature dimensions as JSON and returns the correct class prediction (Setosa, Versicolor, Virginica) and confidence score.

### Phase 3: Modern UI Dashboard
- **Goal**: Create an outstanding, portfolio-ready visual dashboard.
- **Requirements**: `UI-01`, `UI-02`, `UI-03`, `UI-04`, `UI-05`
- **Success Criteria**:
  1. Dashboard has a premium, glowing dark-theme layout with dynamic typography and transitions.
  2. Four interactive sliders allow precise inputs for sepal/petal length/width.
  3. Prediction display features an elegant voice/reveal-style character-by-character typing animation.
  4. Visualization dashboard displays dataset scatter plots, heatmap, and accuracy curves.

### Phase 4: Polish & Documentation
- **Goal**: Clean codebase and produce professional portfolio README.
- **Requirements**: `POL-01`
- **Success Criteria**:
  1. Complete codebase contains clear, beginner-friendly comments.
  2. README.md is formatted professionally, including setup details, ML pipeline discussion, and structure.
