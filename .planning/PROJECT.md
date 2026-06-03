# Project: Iris Flower Predictor

## What This Is

A modern, portfolio-worthy machine learning web application that predicts Iris flower species using supervised learning and the K-Nearest Neighbors (KNN) algorithm. It features a Python Flask backend serving a futuristic, glassmorphism dark-themed dashboard frontend with interactive input sliders, real-time prediction, model confidence scores, and visualization graphs.

## Core Value

Demonstrate key machine learning and full-stack development concepts (supervised learning, classification, data preprocessing/scaling, model persistence, and Flask REST APIs) in a professional, interactive presentation layer.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] **ML-01**: Preprocess the Iris dataset using `StandardScaler`, perform an 80/20 train-test split, and shuffle the data.
- [ ] **ML-02**: Implement a `KNeighborsClassifier` (KNN) model with a default of `n_neighbors=5`, allowing the K value to be tunable.
- [ ] **ML-03**: Train the model on the split dataset, serialize it using `pickle` or `joblib`, and save it under `model/iris_model.pkl`.
- [ ] **ML-04**: Generate evaluation metrics (Accuracy Score, Confusion Matrix, Precision, Recall, F1 Score) and save visual charts.
- [ ] **BACK-01**: Implement a Flask backend that serves the HTML/CSS/JS frontend.
- [ ] **BACK-02**: Implement a `POST /predict` API endpoint that accepts features as JSON and returns predictions and confidence scores.
- [ ] **BACK-03**: Load the saved KNN model and scaler in the Flask app for real-time predictions.
- [ ] **UI-01**: Design a futuristic, dark-mode AI dashboard with responsive CSS grid layout, clean Google Fonts typography (e.g., Inter, Orbitron), and glassmorphism cards.
- [ ] **UI-02**: Provide interactive sliders for the 4 Iris features: Sepal Length, Sepal Width, Petal Length, and Petal Width.
- [ ] **UI-03**: Implement real-time prediction feedback and a loading typing/reveal animation.
- [ ] **UI-04**: Build a visualization tab that renders dataset scatter plots, confusion matrix heatmaps, accuracy graphs, and K-value tuning graphs (using Matplotlib/Seaborn).
- [ ] **UI-05**: Support a "Random Sample" testing feature to quickly fill values from the test set.
- [ ] **POL-01**: Create a comprehensive and professional README.md including an installation guide, ML pipeline description, and screenshots.

### Out of Scope

- Real-time model retraining on the user-facing web app (model is pre-trained and saved).
- User accounts, databases, or cloud storage for prediction history.
- General purpose chatbot (outside the specific chatbot project).

## Context

- **Timeline**: Internship/portfolio submission.
- **Audience**: Technical interviewers and recruiters.
- **Language**: Python, JavaScript, HTML, CSS.

## Constraints

- Must be implemented inside the `Iris Flower Predictor/` subdirectory.
- The model files and scaler files must be version-controlled and saved under `Iris Flower Predictor/model/`.
- Styling must use Vanilla CSS (no Tailwind/Bootstrap unless explicitly asked, to maximize custom UI control).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| K-Nearest Neighbors | Requested supervised learning classifier for the Iris dataset | Approved |
| Pickle/Joblib serialization | Standard python serialization for model persistence | Approved |
| StandardScaler scaling | Essential for distance-based algorithms like KNN | Approved |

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
