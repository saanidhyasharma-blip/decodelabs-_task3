# Requirements: Sentiment Analysis on Product Reviews

**Defined:** 2026-04-29
**Core Value:** Extract meaningful insights from customer reviews by automatically classifying sentiment and visualizing patterns to support business decision-making.

## v1 Requirements

Requirements for the initial Jupyter Notebook project.

### Data Loading & Exploration (DATA)

- [ ] **DATA-01**: Import required libraries (pandas, matplotlib, seaborn, TextBlob)
- [ ] **DATA-02**: Load dataset "Reviews.csv" from local directory (limit to first 5000 rows)
- [ ] **DATA-03**: Display first 10 rows of the dataset
- [ ] **DATA-04**: Print dataset shape (rows and columns)
- [ ] **DATA-05**: Show column names clearly

### Data Cleaning (CLEAN)

- [ ] **CLEAN-01**: Remove null/empty reviews
- [ ] **CLEAN-02**: Remove duplicate entries
- [ ] **CLEAN-03**: Retain only review text and rating columns

### Sentiment Analysis (NLP)

- [ ] **NLP-01**: Calculate polarity using TextBlob for each review
- [ ] **NLP-02**: Classify reviews into Positive, Negative, and Neutral based on polarity scores

### Visualizations (VIZ)

- [ ] **VIZ-01**: Create a bar chart showing sentiment count
- [ ] **VIZ-02**: Create a pie chart showing percentage distribution of sentiments
- [ ] **VIZ-03**: Create a custom chart (e.g., rating vs sentiment)

### Insights & Outputs (OUT)

- [ ] **OUT-01**: Calculate percentage of positive reviews
- [ ] **OUT-02**: Identify common themes or complaints
- [ ] **OUT-03**: Generate actionable business observations and recommendations
- [ ] **OUT-04**: Save clean dataset to CSV
- [ ] **OUT-05**: Save charts as PNG files
- [ ] **OUT-06**: Ensure notebook is clean, well-commented, and properly formatted

## v2 Requirements

Deferred to future iterations.

### Advanced NLP

- **ADV-01**: Use transformer models (BERT, RoBERTa) for higher accuracy
- **ADV-02**: Implement named entity recognition (NER) to identify specific products/features

### Deployment

- **DEP-01**: Deploy as a real-time web application (Streamlit or Flask)
- **DEP-02**: Integrate with a live database for continuous monitoring

## Out of Scope

| Feature | Reason |
|---------|--------|
| Advanced NLP models | High complexity, beyond current assignment scope |
| Real-time deployment | Outside current project goals |
| Full dataset processing | Limited to 5000 rows for performance and focus |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DATA-01 | Phase 1 | Complete |
| DATA-02 | Phase 1 | Complete |
| DATA-03 | Phase 1 | Complete |
| DATA-04 | Phase 1 | Complete |
| DATA-05 | Phase 1 | Complete |
| CLEAN-01 | Phase 2 | Complete |
| CLEAN-02 | Phase 2 | Complete |
| CLEAN-03 | Phase 2 | Complete |
| NLP-01 | Phase 3 | Complete |
| NLP-02 | Phase 3 | Complete |
| VIZ-01 | Phase 4 | Complete |
| VIZ-02 | Phase 4 | Complete |
| VIZ-03 | Phase 4 | Complete |
| OUT-01 | Phase 5 | Pending |
| OUT-02 | Phase 5 | Pending |
| OUT-03 | Phase 5 | Pending |
| OUT-04 | Phase 5 | Pending |
| OUT-05 | Phase 5 | Pending |
| OUT-06 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 19 total
- Mapped to phases: 19
- Unmapped: 0 ✓

---
*Requirements defined: 2026-04-29*
*Last updated: 2026-04-29 after initial definition*
