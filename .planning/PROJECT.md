# Sentiment Analysis on Product Reviews

## What This Is

A Jupyter Notebook project focused on performing sentiment analysis on product reviews. It processes a dataset of reviews to extract and display key information, providing a foundation for understanding customer feedback.

## Core Value

Enable quick and clear insights into product review data through automated sentiment analysis and structured data exploration.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Import required libraries: pandas
- [ ] Load the dataset "Reviews.csv" from local directory
- [ ] Load only first 5000 rows using nrows parameter
- [ ] Display first 10 rows of dataset
- [ ] Print shape (rows and columns)
- [ ] Show column names clearly
- [ ] Ensure code is clean and well-commented
- [ ] Ensure output is properly formatted

### Out of Scope

- [Advanced NLP] — Initial focus is on data loading and basic exploration.
- [Visualizations] — Focus is on structured data output for now.

## Context

- The project uses a CSV dataset ("Reviews.csv") which is expected to be in the local directory.
- The initial exploration is limited to the first 5000 rows for performance and focus.

## Constraints

- **Tech Stack**: Python, Pandas, Jupyter Notebook.
- **Dataset**: Must be named `Reviews.csv`.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use Pandas | Standard library for data manipulation and CSV loading. | — Pending |
| Limit to 5000 rows | Ensures quick iteration during initial setup and analysis. | — Pending |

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
*Last updated: 2026-04-29 after initialization*
