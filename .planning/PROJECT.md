# Sentiment Analysis on Product Reviews

## What This Is

A Jupyter Notebook project that performs sentiment analysis on product reviews using NLP techniques. The project processes review data, classifies sentiment, visualizes trends, and generates actionable business insights.

## Core Value

Extract meaningful insights from customer reviews by automatically classifying sentiment (Positive, Negative, Neutral) and visualizing patterns to support business decision-making.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Import required libraries: pandas, matplotlib, seaborn, TextBlob
- [ ] Load dataset (first 5000 rows)
- [ ] Explore dataset (head, shape, columns)
- [ ] Clean data:
   - Remove null/empty reviews
   - Remove duplicates
   - Keep only review text and rating
- [ ] Perform sentiment analysis:
   - Calculate polarity using TextBlob
   - Classify into Positive, Negative, Neutral
- [ ] Create visualizations:
   - Bar chart (sentiment count)
   - Pie chart (percentage distribution)
   - Custom chart (rating vs sentiment OR word analysis)
- [ ] Generate insights:
   - % of positive reviews
   - Common complaints
   - Observations
   - Business recommendation
- [ ] Save outputs:
   - Clean dataset
   - Charts as PNG
   - Notebook + summary file

### Out of Scope

- Advanced NLP models (like BERT, transformers)
- Real-time deployment or web app
- Full dataset processing (beyond 5000 rows)

## Context

- The project uses a CSV dataset ("Reviews.csv") which is expected to be in the local directory.
- The initial exploration is limited to the first 5000 rows for performance and focus.

## Constraints

- **Tech Stack**: Python, Pandas, Matplotlib, Seaborn, TextBlob, Jupyter Notebook.
- **Dataset**: Must be named `Reviews.csv`.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use Pandas | Standard library for data manipulation and CSV loading. | — Pending |
| Limit to 5000 rows | Ensures quick iteration during initial setup and analysis. | — Pending |
| Use TextBlob for sentiment analysis | Simple and effective for beginner NLP tasks | — Pending |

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
*Last updated: 2026-04-29 after project refinement*

