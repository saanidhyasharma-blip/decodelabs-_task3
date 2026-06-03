# Requirements

## v1 Requirements

### Machine Learning (ML)
- [x] **ML-01**: Preprocess the Iris dataset using `StandardScaler`, perform an 80/20 train-test split, and shuffle the data.
- [x] **ML-02**: Implement a `KNeighborsClassifier` model with a default of `n_neighbors=5`, allowing the K value to be tunable.
- [x] **ML-03**: Train the model on the split dataset, serialize it using `pickle` or `joblib`, and save it under `model/iris_model.pkl`.
- [x] **ML-04**: Generate evaluation metrics (Accuracy Score, Confusion Matrix, Precision, Recall, F1 Score) and save visual charts.

### Backend (BACK)
- [x] **BACK-01**: Implement a Flask backend that serves the HTML/CSS/JS frontend.
- [x] **BACK-02**: Implement a `POST /predict` API endpoint that accepts features as JSON and returns predictions and confidence scores.
- [x] **BACK-03**: Load the saved KNN model and scaler in the Flask app for real-time predictions.

### Frontend & UI (UI)
- [x] **UI-01**: Design a futuristic, dark-mode AI dashboard with responsive CSS grid layout, clean Google Fonts typography, and glassmorphism cards.
- [x] **UI-02**: Provide interactive sliders for the 4 Iris features: Sepal Length, Sepal Width, Petal Length, and Petal Width.
- [x] **UI-03**: Implement real-time prediction feedback and a loading/typing animation reveal effect.
- [x] **UI-04**: Build a visualization tab that renders dataset scatter plots, confusion matrix heatmaps, accuracy graphs, and K-value tuning graphs.
- [x] **UI-05**: Support a "Random Sample" testing feature to quickly fill values from the test set.

### Polish & Quality (POL)
- [x] **POL-01**: Create a comprehensive and professional README.md including an installation guide, ML pipeline description, and screenshots.

---

## v2 Requirements (Deferred)
- [ ] **ML-05**: Support other classifiers (e.g., Support Vector Machines, Decision Trees) and compare metrics in real-time.
- [ ] **UI-06**: AI chatbot assistant to guide users through ML concepts.

---

## Out of Scope
- Real-time model retraining on the user-facing web app.
- User accounts, databases, or cloud storage for prediction history.
- General purpose chatbot.

---
## Traceability

| Requirement ID | Phase | Plan | Status |
|----------------|-------|------|--------|
| **ML-01**      | Phase 1 | PLAN.md | Completed |
| **ML-02**      | Phase 1 | PLAN.md | Completed |
| **ML-03**      | Phase 1 | PLAN.md | Completed |
| **ML-04**      | Phase 1 | PLAN.md | Completed |
| **BACK-01**    | Phase 2 | PLAN.md | Completed |
| **BACK-02**    | Phase 2 | PLAN.md | Completed |
| **BACK-03**    | Phase 2 | PLAN.md | Completed |
| **UI-01**      | Phase 3 | PLAN.md | Completed |
| **UI-02**      | Phase 3 | PLAN.md | Completed |
| **UI-03**      | Phase 3 | PLAN.md | Completed |
| **UI-04**      | Phase 3 | PLAN.md | Completed |
| **UI-05**      | Phase 3 | PLAN.md | Completed |
| **POL-01**      | Phase 4 | PLAN.md | Completed |
