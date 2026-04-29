# Phase 1: Setup & Data Loading - Context

**Gathered:** 2026-04-29
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase initializes the Jupyter Notebook and performs the initial data loading and exploration.

Deliverables:
- `sentiment_analysis.ipynb` with initial code cells.
- Successful loading of `Reviews.csv` (first 5000 rows).
- Initial data profiling output (head, shape, columns).

</domain>

<decisions>
## Implementation Decisions

### Notebook Setup
- Use a single Jupyter Notebook: `sentiment_analysis.ipynb`.
- Libraries: `pandas`, `matplotlib`, `seaborn`, `TextBlob` (though only pandas is strictly needed for the initial steps, all should be imported as per requirements).

### Data Loading
- Dataset: `Reviews.csv`.
- Method: `pd.read_csv('Reviews.csv', nrows=5000)`.

### Exploration
- Display: `df.head(10)`.
- Metadata: `print(df.shape)` and `print(df.columns)`.

### DISCRETION
- Code should be clean and well-commented.
- Use markdown cells for headers and descriptions.

</decisions>

<canonical_refs>
## Canonical References

- [PROJECT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/PROJECT.md)
- [REQUIREMENTS.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/REQUIREMENTS.md)

</canonical_refs>

<specifics>
## Specific Ideas

- The user specifically requested `nrows=5000` and `df.head(10)`.
- Shape and columns must be printed clearly.

</specifics>

---

*Phase: 01-setup-data-loading*
*Context gathered: 2026-04-29 after initialization*
