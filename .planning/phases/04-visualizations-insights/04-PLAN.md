# Plan: Phase 4 - Visualizations & Insights

Create charts to visualize sentiment distribution and relationship with ratings, then export them.

## Wave 1: Visualization Logic
Goal: Implement the charting code.

### [01-01] Bar Chart: Sentiment Count
Create a bar chart showing the count of each sentiment category.
- **Action**: Use `sns.countplot` or `plt.bar` with colors ['green', 'red', 'gray'].
- **Read First**: [04-CONTEXT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/phases/04-visualizations-insights/04-CONTEXT.md)
- **Acceptance Criteria**: Bar chart is generated with Positive (green), Negative (red), Neutral (gray).

### [01-02] Pie Chart: Distribution
Create a pie chart showing the percentage distribution.
- **Action**: Use `plt.pie` with `autopct='%1.1f%%'`.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Pie chart shows percentage labels.

### [01-03] Custom Chart: Rating vs Sentiment
Create a chart comparing ratings across sentiment categories.
- **Action**: Calculate average rating per sentiment and plot as a bar chart.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Chart showing relationship between rating and sentiment is generated.

## Wave 2: Export & Insights
Goal: Save the charts and generate observations.

### [02-01] Save Charts
Save all generated charts as PNG files in a `charts/` folder.
- **Action**:
    - `os.makedirs('charts', exist_ok=True)`
    - `plt.savefig('charts/sentiment_count.png')`, etc.
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: `charts/` folder exists and contains PNG files.

### [02-02] Generate Insights
Add a markdown cell with textual insights based on the analysis.
- **Action**: Describe the findings (e.g., majority sentiment, correlation with ratings).
- **Read First**: [sentiment_analysis.ipynb](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/sentiment_analysis.ipynb)
- **Acceptance Criteria**: Notebook contains an "Insights" section.

## Verification Criteria

- [ ] `charts/` folder contains at least 3 PNG files.
- [ ] Charts have correct colors and labels.
- [ ] `tight_layout()` is used.

## Must Haves

- Clear titles and labels on all charts.
- No original data modification.

---

*Plan: 04-visualizations-insights*
*Phase: 04*
