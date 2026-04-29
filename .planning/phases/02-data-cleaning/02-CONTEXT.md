# Phase 2: Data Cleaning - Context

**Gathered:** 2026-04-29
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase cleans the loaded dataset to prepare it for sentiment analysis.

Deliverables:
- Cleaned DataFrame in `sentiment_analysis.ipynb`.
- No null or empty reviews.
- No duplicate reviews.
- Columns renamed to `review` and `rating`.
- Statistics on rows removed displayed.

</domain>

<decisions>
## Implementation Decisions

### Cleaning Steps
1. **Null Check**: Drop rows where `df['Text']` is null or whitespace.
2. **Duplicate Check**: Drop duplicates based on the `Text` column.
3. **Column Selection**: Select `['Text', 'Score']`.
4. **Renaming**: Rename `Text` to `review` and `Score` to `rating`.

### Metrics
- Calculate `initial_rows = len(df)`.
- After cleaning, calculate `final_rows = len(df)`.
- Display `initial_rows - final_rows` as the number of rows removed.

### DISCRETION
- Use `inplace=True` or reassignment clearly.
- Add descriptive markdown headers for the cleaning section.

</decisions>

<canonical_refs>
- [PROJECT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/PROJECT.md)
- [REQUIREMENTS.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/REQUIREMENTS.md)

</canonical_refs>

---

*Phase: 02-data-cleaning*
*Context gathered: 2026-04-29 after Phase 1 completion*
