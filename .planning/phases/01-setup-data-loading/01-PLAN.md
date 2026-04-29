# Plan: Phase 1 - Setup & Data Loading

Initialize the Jupyter Notebook environment and perform initial data loading and exploration.

## Wave 1: Environment Setup
Goal: Create the notebook and import libraries.

### [01-01] Initialize Notebook
Create the `sentiment_analysis.ipynb` file with initial markdown and code cells.
- **Action**: Create `sentiment_analysis.ipynb` with a markdown cell for the project title and a code cell for imports.
- **Read First**: [.planning/PROJECT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/PROJECT.md)
- **Acceptance Criteria**: `sentiment_analysis.ipynb` exists and contains "# Sentiment Analysis on Product Reviews".

### [01-02] Import Libraries
Import the required libraries: `pandas`, `matplotlib.pyplot`, `seaborn`, and `TextBlob`.
- **Action**: Add `import pandas as pd`, `import matplotlib.pyplot as plt`, `import seaborn as sns`, and `from textblob import TextBlob` to the first code cell.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Code cell contains all 4 imports.

## Wave 2: Data Loading
Goal: Load the dataset into a DataFrame.

### [02-01] Load Dataset
Load the `Reviews.csv` dataset using `pandas` with the `nrows=5000` parameter.
- **Action**: Add code `df = pd.read_csv('Reviews.csv', nrows=5000)` to a new code cell.
- **Read First**: [01-CONTEXT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/phases/01-setup-data-loading/01-CONTEXT.md)
- **Acceptance Criteria**: Code cell contains `pd.read_csv('Reviews.csv', nrows=5000)`.

## Wave 3: Initial Exploration
Goal: Display and verify the loaded data.

### [03-01] Display Head
Display the first 10 rows of the dataset.
- **Action**: Add `df.head(10)` to a new code cell.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Code cell contains `df.head(10)`.

### [03-02] Print Metadata
Print the shape and column names of the dataset.
- **Action**: Add `print("Dataset Shape:", df.shape)` and `print("Columns:", df.columns.tolist())` to a new code cell.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Code cell contains `print("Dataset Shape:", df.shape)` and `print("Columns:", df.columns.tolist())`.

## Verification Criteria

- [ ] `sentiment_analysis.ipynb` exists.
- [ ] Libraries are imported without error.
- [ ] `Reviews.csv` is loaded (if present).
- [ ] First 10 rows, shape, and columns are displayed/printed.

## Must Haves

- `nrows=5000` must be used.
- `df.head(10)` must be used.
- Code must be commented.

---

*Plan: 01-setup-data-loading*
*Phase: 01*
