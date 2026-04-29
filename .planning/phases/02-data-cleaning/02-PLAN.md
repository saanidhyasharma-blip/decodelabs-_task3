# Plan: Phase 2 - Data Cleaning

Clean the dataset by removing nulls, duplicates, and unnecessary columns, and renaming essential columns.

## Wave 1: Data Cleaning Logic
Goal: Implement the core cleaning steps.

### [01-01] Remove Nulls & Duplicates
Add code to remove null/empty reviews and duplicate review text.
- **Action**: 
    - Store `initial_rows = len(df)`.
    - Drop rows where `Text` is null: `df.dropna(subset=['Text'], inplace=True)`.
    - Drop rows where `Text` is empty string or whitespace.
    - Drop duplicates: `df.drop_duplicates(subset=['Text'], inplace=True)`.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Code includes `dropna` and `drop_duplicates` on the `Text` column.

### [01-02] Filter & Rename Columns
Keep only `Text` and `Score` columns and rename them to `review` and `rating`.
- **Action**:
    - `df = df[['Text', 'Score']]`
    - `df.rename(columns={'Text': 'review', 'Score': 'rating'}, inplace=True)`
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: `df` contains only `review` and `rating` columns.

## Wave 2: Metrics & Review
Goal: Display cleaning statistics and verify results.

### [02-01] Show Cleaning Stats
Calculate and display the number of rows removed.
- **Action**:
    - `rows_removed = initial_rows - len(df)`
    - `print(f"Number of rows removed: {rows_removed}")`
    - `print(f"Final dataset shape: {df.shape}")`
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Output displays row count removed and final shape.

### [02-02] Display Sample
Show the first 5 rows of the cleaned data.
- **Action**: `display(df.head(5))`
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Output displays first 5 rows of cleaned data.

## Verification Criteria

- [ ] `df` has no nulls in `review`.
- [ ] `df` has no duplicates in `review`.
- [ ] `df` columns are exactly `review` and `rating`.
- [ ] Row removal count is displayed correctly.

## Must Haves

- Do NOT aggressively drop rows beyond the specified steps.
- Comments explaining each cleaning step.

---

*Plan: 02-data-cleaning*
*Phase: 02*
