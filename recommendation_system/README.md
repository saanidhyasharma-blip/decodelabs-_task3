# NexusRec — AI Course Recommendation System

NexusRec is a modern, portfolio-ready machine learning web application that dynamically recommends technology and artificial intelligence courses to users based on their custom interests. The project features a Python Flask backend serving a responsive, futuristic glassmorphism dashboard UI styled with glowing gradients and interactive analytics charts.

![Dashboard Showcase](./screenshots/dashboard.png)

## Core Machine Learning Concepts

NexusRec uses **Content-Based Filtering** to generate course suggestions. Rather than analyzing other users' histories (collaborative filtering), content-based models build a vector representation of items based on their textual content (title, tags, description, category) and match them directly with a user interest query vector.

The system relies on two mathematical cornerstones: **TF-IDF Vectorization** and **Cosine Similarity**.

---

### 1. TF-IDF (Term Frequency-Inverse Document Frequency)
TF-IDF is a statistical formula used to measure how important a word is to a document in a collection or corpus. It increases proportionally to the number of times a word appears in the document but is offset by the frequency of the word in the corpus, which helps filter out common words (like "the", "a", "of", "and").

#### Term Frequency (TF)
Term Frequency measures how frequently a term $t$ occurs in a document $d$:

$$TF(t, d) = \frac{\text{Count of term } t \text{ in document } d}{\text{Total number of terms in document } d}$$

#### Inverse Document Frequency (IDF)
Inverse Document Frequency measures how important a term is across the entire set of documents $D$. Words that are rare across all documents receive a high IDF score:

$$IDF(t, D) = \log\left(\frac{1 + |D|}{1 + |\{d \in D : t \in d\}|}\right) + 1$$

#### TF-IDF Weight
The final weight is the product of TF and IDF:

$$TFIDF(t, d, D) = TF(t, d) \times IDF(t, D)$$

In our system, we represent each course as a combined document of its title, category, tags (weighted twice), and description. These documents are converted into a sparse matrix of TF-IDF numerical vectors.

---

### 2. Cosine Similarity
To determine how similar the user's preferences are to each course, the engine calculates the **Cosine Similarity** between the user query vector $\vec{u}$ and each course vector $\vec{v}$.

Cosine similarity measures the cosine of the angle between two non-zero vectors in a multi-dimensional space. Unlike Euclidean distance, which measures absolute distance, Cosine Similarity focuses on the direction (angle) of the vectors, meaning it is unaffected by document length:

$$Similarity(\vec{u}, \vec{v}) = \cos(\theta) = \frac{\vec{u} \cdot \vec{v}}{\|\vec{u}\| \|\vec{v}\|} = \frac{\sum_{i=1}^{n} u_i v_i}{\sqrt{\sum_{i=1}^{n} u_i^2} \sqrt{\sum_{i=1}^{n} v_i^2}}$$

- A score of **1.0 (100%)** means the vectors point in the exact same direction (perfect match).
- A score of **0.0 (0%)** means the vectors are orthogonal (no matching terms).

---

## System Architecture & Pipeline

```mermaid
graph TD
    A[User Interests Tags] -->|Concatenate to Query String| B(User Query Vectorizer)
    C[dataset.csv] -->|Combine fields: Title+Tags+Desc| D[TfidfVectorizer Fit]
    B -->|Transform Query| E[User Profile Vector]
    D -->|Transform Courses| F[Course Document Vectors Matrix]
    E --> G[Cosine Similarity Calculation]
    F --> G
    G -->|Compute Scores| H[Ranked Recommendations List]
    H -->|Match Score > 0| I[Match Output Cards]
    H -->|No Matches / Empty Query| J[Fallback: Top-Rated Courses]
    I --> K[Chart.js Plots & Glassmorphic Dashboard UI]
    J --> K
```

---

## Tech Stack

- **Backend**: Python 3.10+, Flask
- **Machine Learning & Core Analytics**: Scikit-learn, Pandas, NumPy
- **Frontend**: HTML5, Vanilla CSS3 (Custom Glassmorphism, animations), Vanilla JavaScript
- **Visualizations**: Chart.js (CDN-loaded, styled dynamically for dark mode)

---

## Installation & Running Locally

Follow these steps to run the application on your computer:

### Prerequisite
Ensure you have Python installed. You can check your version using:
```bash
python --version
```

### 1. Navigate to the project directory
```bash
cd recommendation_system
```

### 2. Install dependencies
```bash
pip install -r requirements.txt
```

### 3. Start the Flask server
```bash
python app.py
```

The server will initialize the recommendation engine and start listening on:
`http://127.0.0.1:5000`

Open this address in your web browser to interact with the NexusRec dashboard!

---

## Core Project Directory Structure

```text
recommendation_system/
│
├── app.py                      # Flask server routes & API endpoints
├── requirements.txt            # Python dependencies lists
├── test_api.py                 # Flask test client unit checks
├── test_recommender.py         # Recommendation engine logical tests
│
├── recommendation_engine/
│   ├── dataset.csv             # Structured course dataset (40 records)
│   └── recommender.py          # TF-IDF & Cosine Similarity logic
│
├── templates/
│   └── index.html              # Frontend dashboard layout
│
├── static/
│   ├── style.css               # Glassmorphic dark-mode CSS styles
│   └── script.js               # Client controllers & Chart.js setups
│
└── screenshots/
    └── dashboard.png           # Visual asset of the stable UI
```
