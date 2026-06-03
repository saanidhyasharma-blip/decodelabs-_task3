# Iris Flower Species Predictor — Machine Learning Dashboard

A modern, portfolio-worthy web application that classifies Iris flower species using supervised learning and the **K-Nearest Neighbors (KNN)** algorithm. It features a lightweight **Python Flask** backend serving a responsive, futuristic **glassmorphic dark-theme** user interface.

This project is structured as an impressive, self-contained internship submission demonstrating end-to-end full-stack machine learning engineering.

---

## 🚀 Key Features

* **Real-Time Inference**: Adjust features via interactive sliders to instantly predict flower species.
* **Model Confidence Metrics**: Displays exact classification probability using KNN `predict_proba`.
* **Futuristic Glassmorphic UI**: Frog-frosted card designs with dynamic, species-coded neon glows (Cyan for Setosa, Purple for Versicolor, Pink for Virginica).
* **AI Scan & Reveal Animation**: Simulates a live neural scan using typewriter character animations and sonar wave loaders.
* **Random Sample Testing**: Instantly pre-fills inputs with real test-set samples representing different species for rapid verification.
* **Visualization Dashboard**: Dedicated analytics panel displaying pre-generated dataset distributions, confusion matrices, and validation hyperparameter tuning curves.
* **Fully Standardized Scaling**: Seamless integration of a saved `StandardScaler` to prevent feature magnitude bias.

---

## 🛠️ Technology Stack

* **Machine Learning**: Scikit-Learn, NumPy, Pandas
* **Backend**: Python 3.x, Flask
* **Frontend**: HTML5, Vanilla CSS3 (Custom Grid/Flex), Vanilla JavaScript (ES6)
* **Visualization**: Matplotlib, Seaborn

---

## 📁 Project Structure

```text
Iris Flower Predictor/
│
├── app.py                     # Flask web server & inference handler
├── requirements.txt           # Python library dependencies
├── README.md                  # Project documentation (this file)
│
├── model/
│   ├── train_model.py         # Pipeline script (train, split, scale, plot)
│   ├── iris_model.pkl         # Serialized KNN model (pickle)
│   └── scaler.pkl             # Serialized StandardScaler (pickle)
│
├── templates/
│   └── index.html             # Dashboard HTML structure
│
└── static/
    ├── style.css              # Custom CSS styling (glassmorphic theme)
    ├── script.js              # Interactive UI and API integration
    └── images/
        ├── dataset_scatter.png # Pre-generated scatter plot
        ├── confusion_matrix.png # Pre-generated heatmap
        └── k_tuning_graph.png # Pre-generated tuning curve
```

---

## ⚙️ Installation & Running

### 1. Clone the repository and navigate to the project directory:
```bash
cd "Iris Flower Predictor"
```

### 2. Install dependencies:
Make sure you have Python installed. Run:
```bash
pip install -r requirements.txt
```

### 3. Run the Machine Learning Pipeline:
To train the model and pre-generate the analytics dashboard plots, run:
```bash
python model/train_model.py
```
This trains the KNN classifier, fits the scaler, prints performance statistics, and writes serialization files (`.pkl`) and graphs (`.png`).

### 4. Launch the Web Application:
Start the Flask development server:
```bash
python app.py
```
Open your web browser and navigate to:
```text
http://127.0.0.1:5000
```

---

## 🧠 Machine Learning Pipeline Explanation

### 1. The Dataset
The model trains on the classic **Scikit-learn Iris Dataset** containing **150 samples** across **3 classes** (Setosa, Versicolor, Virginica) and **4 numerical features**:
* Sepal Length (cm)
* Sepal Width (cm)
* Petal Length (cm)
* Petal Width (cm)

### 2. Preprocessing & Feature Scaling
Because K-Nearest Neighbors (KNN) utilizes Euclidean distance calculations, features with larger scales will dominate the metric. To prevent this, we:
* Shuffle the samples to avoid ordering bias.
* Apply a stratified **80/20 train-test split** (120 training samples, 30 testing samples).
* Fit a `StandardScaler` on the training set:
  $$\mu = 0, \sigma = 1$$
* Save the scaler object to scale real-time user inputs identically at web inference time.

### 3. Model Tuning & Persistence
We train a `KNeighborsClassifier` from Scikit-Learn.
* **Default Hyperparameter**: $K = 5$ (`n_neighbors=5`).
* **Hyperparameter Validation**: Running accuracy tests for $K$ from 1 to 15 indicates optimal accuracy peaking around $K=5$, verifying our default.
* **Persistence**: The trained KNN model and scaler are serialized using Python's `pickle` library, allowing instant loading in `app.py` without requiring retraining on startup.

### 4. Evaluation Performance Metrics
Running `train_model.py` outputs the following evaluation metrics on the unseen test set (30 samples):
* **Accuracy Score**: **93.33%** (28/30 correct classifications).
* **Recall & Precision**:
  * *Setosa*: 1.00 Precision, 1.00 Recall (Perfect separation).
  * *Versicolor*: 0.83 Precision, 1.00 Recall.
  * *Virginica*: 1.00 Precision, 0.80 Recall.

---

## 🔮 Future Improvements

1. **Retraining Interface**: Allow users to upload custom CSV datasets on the dashboard to retrain the classifier on the fly.
2. **Algorithm Comparisons**: Expose selectors to compare KNN predictions with support vector machines (SVM) or decision tree classifiers.
3. **Dimensionality Reduction**: Visualizing feature clusters in 2D space using Principal Component Analysis (PCA) directly on the web page.
