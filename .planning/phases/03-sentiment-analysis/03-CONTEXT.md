# Phase 3: Sentiment Analysis - Context

**Gathered:** 2026-04-29
**Status:** Ready for planning

<domain>
## Phase Boundary

This phase implements the core sentiment analysis logic using the TextBlob library.

Deliverables:
- Polarity calculation function.
- `polarity` and `sentiment` columns in the DataFrame.
- Sentiment distribution counts displayed.

</domain>

<decisions>
## Implementation Decisions

### Polarity Calculation
- Library: `TextBlob`.
- Function: `get_polarity(text)`.
- Metric: `TextBlob(text).sentiment.polarity`.

### Classification
- Positive: `polarity > 0`
- Negative: `polarity < 0`
- Neutral: `polarity == 0`

### Display
- `df.head(5)` showing `review`, `rating`, `polarity`, `sentiment`.
- `df['sentiment'].value_counts()` for distribution.

</decisions>

<canonical_refs>
- [PROJECT.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/PROJECT.md)
- [REQUIREMENTS.md](file:///c:/Users/Saanidhya%20sharma/OneDrive%20-%20kiit.ac.in/Desktop/internship%20work/.planning/REQUIREMENTS.md)

</canonical_refs>

---

*Phase: 03-sentiment-analysis*
*Context gathered: 2026-04-29 after Phase 2 completion*
