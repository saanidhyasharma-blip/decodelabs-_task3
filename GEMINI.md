<!-- GSD:project-start source:PROJECT.md -->
## Project

A modern, portfolio-worthy machine learning web application that predicts Iris flower species using supervised learning and the K-Nearest Neighbors (KNN) algorithm. It features a Python Flask backend serving a responsive, futuristic glassmorphism dashboard frontend.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->
## Technology Stack

- **Backend**: Python 3.x, Flask (web server and API)
- **Machine Learning**: Scikit-learn, Pandas, NumPy, Joblib/Pickle (serialization)
- **Frontend**: HTML5, Vanilla CSS3 (no Tailwind/Bootstrap unless requested), Vanilla JavaScript
- **Visualization**: Matplotlib, Seaborn (for pre-generated metric graphs)
- **API Protocol**: JSON over HTTP (`POST /predict`)
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

- **Feature Scaling**: All input features must be normalized using a saved `StandardScaler` matching the training distribution.
- **Tuning**: The model configuration should allow tuning the K parameter (`n_neighbors`).
- **Aesthetics**: Premium, responsive, glassmorphism dark mode UI with interactive sliders, loading typing animations, and visual plots.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

- Model training pipeline (`train_model.py`) pre-processes the dataset, fits a KNN classifier, saves the model/scaler, and outputs metrics.
- Client-side application (`script.js`) captures feature values from inputs/sliders and sends them via JSON to the backend.
- Flask app (`app.py`) loads the trained model/scaler, runs real-time inference on `POST /predict`, and returns the predicted species and confidence.
- Client displays predictions with character-by-character animation and visual feedback.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project skills found. Add skills to any of: `.agent/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:
- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` — do not edit manually.
<!-- GSD:profile-end -->
