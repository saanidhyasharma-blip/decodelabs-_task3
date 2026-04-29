# Plan: Phase 3 - Sentiment Analysis

Calculate sentiment polarity and classify reviews into sentiment categories using TextBlob.

## Wave 1: Implementation
Goal: Implement the sentiment calculation and classification.

### [01-01] Define Polarity Function
Create a function to extract polarity from text using TextBlob.
- **Action**: Add `def get_polarity(text): return TextBlob(text).sentiment.polarity` to a new code cell.
- **Read First**: [03-CONTEXT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/phases/03-sentiment-analysis/03-CONTEXT.md)
- **Acceptance Criteria**: Function `get_polarity` is defined.

### [01-02] Apply Polarity
Apply the function to the `review` column to create the `polarity` column.
- **Action**: Add `df['polarity'] = df['review'].apply(get_polarity)` to the code cell.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: `df` has a `polarity` column.

### [01-03] Classify Sentiment
Create the `sentiment` column based on `polarity` scores.
- **Action**: Add logic to map polarity to 'Positive', 'Negative', or 'Neutral'.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: `df` has a `sentiment` column with categorized values.

## Wave 2: Results Display
Goal: Show the outcome of the sentiment analysis.

### [02-01] Display Results
Display the first 5 rows with the new columns and the sentiment distribution.
- **Action**: 
    - `display(df.head(5))`
    - `print(df['sentiment'].value_counts())`
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Output displays data sample and sentiment counts.

## Verification Criteria

- [ ] `polarity` column contains values between -1 and 1.
- [ ] `sentiment` column correctly reflects polarity (e.g., >0 is Positive).
- [ ] No original text is modified.

## Must Haves

- Clean and well-commented code.
- Use `df['review'].apply()` properly.

---

*Plan: 03-sentiment-analysis*
*Phase: 03*
