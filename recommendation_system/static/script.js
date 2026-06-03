// ==========================================================================
// NexusRec Frontend Application Logic
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. Core State
    // ---------------------------------------------------------
    let activeTags = [];
    let favorites = JSON.parse(localStorage.getItem('nexusrec_favorites')) || [];
    
    const PREDEFINED_TAGS_POOL = [
        'python', 'machine-learning', 'web-development', 'cloud', 'ai', 
        'automation', 'security', 'data-science', 'backend', 'react', 
        'docker', 'kubernetes', 'sql', 'devops', 'hacking', 'javascript', 
        'testing', 'pytorch', 'deep-learning', 'transformers', 'django',
        'golang', 'linux', 'typescript', 'fastapi', 'ux-design', 'figma'
    ];

    // Chart.js instances (tracked globally to allow updates & cleanups)
    let scoresChartInstance = null;
    let categoriesChartInstance = null;

    // ---------------------------------------------------------
    // 2. DOM Elements Selection
    // ---------------------------------------------------------
    const interestSearchInput = document.getElementById('interest-search');
    const addTagBtn = document.getElementById('add-tag-btn');
    const suggestionsDropdown = document.getElementById('search-suggestions');
    const selectedTagsContainer = document.getElementById('selected-tags');
    const predefinedTagsContainer = document.getElementById('predefined-tags');
    const favoritesListContainer = document.getElementById('favorites-list');
    const favoritesBadge = document.getElementById('favorites-badge');
    const resultsCountBadge = document.getElementById('results-count');
    const topNSelect = document.getElementById('top-n-select');
    const recommendationsGrid = document.getElementById('recommendations-grid');
    const loadingSpinner = document.getElementById('loading-spinner');

    // ---------------------------------------------------------
    // 3. Setup and Initialization
    // ---------------------------------------------------------
    function init() {
        renderPredefinedTags();
        renderFavorites();
        fetchRecommendations(); // Fetch defaults on page load
    }

    // ---------------------------------------------------------
    // 4. Recommendation API & Rendering
    // ---------------------------------------------------------
    function fetchRecommendations() {
        showLoader();
        
        const payload = {
            interests: activeTags,
            top_n: parseInt(topNSelect.value, 10)
        };

        fetch('/recommend', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('API server returned an error status');
            }
            return response.json();
        })
        .then(data => {
            hideLoader();
            const recs = data.recommendations || [];
            renderRecommendations(recs);
            renderCharts(recs);
            resultsCountBadge.textContent = `${recs.length} Recommendations`;
        })
        .catch(err => {
            hideLoader();
            console.error('Error fetching recommendations:', err);
            recommendationsGrid.innerHTML = `
                <div class="glass-card" style="padding: 2rem; text-align: center; border-color: rgba(239, 68, 68, 0.3);">
                    <i class="fa-solid fa-triangle-exclamation" style="font-size: 2rem; color: #ef4444; margin-bottom: 1rem;"></i>
                    <p style="color: #fca5a5;">Failed to fetch recommendations from backend server. Make sure Flask app is running.</p>
                </div>
            `;
        });
    }

    function renderRecommendations(recommendations) {
        // Clear previous content
        recommendationsGrid.innerHTML = '';

        if (recommendations.length === 0) {
            recommendationsGrid.innerHTML = `
                <div class="glass-card" style="padding: 3rem; text-align: center;">
                    <p style="color: var(--text-secondary); font-style: italic;">No recommendations found matching your tags.</p>
                </div>
            `;
            return;
        }

        recommendations.forEach((rec, idx) => {
            const isFav = favorites.some(fav => fav.title === rec.title);
            const matchScorePct = Math.round(rec.match_percentage * 100);
            
            // Build star ratings
            const fullStars = Math.floor(rec.rating);
            const halfStar = rec.rating % 1 >= 0.5 ? 1 : 0;
            const emptyStars = 5 - fullStars - halfStar;
            
            let starsHTML = '';
            for (let i = 0; i < fullStars; i++) starsHTML += '<i class="fa-solid fa-star"></i>';
            if (halfStar) starsHTML += '<i class="fa-solid fa-star-half-stroke"></i>';
            for (let i = 0; i < emptyStars; i++) starsHTML += '<i class="fa-regular fa-star"></i>';

            // Determine similarity class color mapping
            let scoreClass = 'score-none';
            let barFillClass = 'fill-none';
            if (matchScorePct > 50) {
                scoreClass = 'score-high';
                barFillClass = 'fill-high';
            } else if (matchScorePct > 0) {
                scoreClass = 'score-mid';
                barFillClass = 'fill-mid';
            }

            // Build skills overlap tags
            let overlapHTML = '';
            if (rec.overlap_skills && rec.overlap_skills.length > 0) {
                overlapHTML = `<div class="skills-overlap-row">
                    <span>Overlap:</span>
                    ${rec.overlap_skills.map(skill => `<span class="overlap-pill">${skill}</span>`).join('')}
                </div>`;
            }

            // Determine difficulty class
            const diffClass = rec.difficulty.toLowerCase();

            // Card structure
            const card = document.createElement('div');
            card.className = `glass-card course-card ${matchScorePct > 50 ? 'high-match' : ''}`;
            card.style.animationDelay = `${idx * 0.1}s`;

            card.innerHTML = `
                <div class="card-top">
                    <div class="badge-row">
                        <span class="category-badge">${rec.category}</span>
                        <span class="difficulty-badge ${diffClass}">${rec.difficulty}</span>
                        <span class="duration-badge"><i class="fa-regular fa-clock"></i> ${rec.duration}</span>
                    </div>
                    <div class="card-actions">
                        <div class="match-score-pill ${scoreClass}">
                            <i class="fa-solid fa-gauge-high"></i>
                            <span>${matchScorePct}% Match</span>
                        </div>
                        <button class="fav-toggle-btn ${isFav ? 'favorited' : ''}" data-title="${rec.title}" data-category="${rec.category}" data-difficulty="${rec.difficulty}">
                            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                        </button>
                    </div>
                </div>
                <h3 class="course-title">${rec.title}</h3>
                <p class="course-desc">${rec.description}</p>
                
                <div class="card-footer-metrics" style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 0.8rem; margin-top: 0.2rem;">
                    <div class="star-rating">
                        ${starsHTML}
                        <span style="color: var(--text-secondary); margin-left: 0.4rem; font-size: 0.8rem;">${rec.rating.toFixed(1)}</span>
                    </div>
                </div>

                ${overlapHTML}

                <div class="match-bar-container">
                    <div class="match-bar-meta">
                        <span>Match Relevance</span>
                        <span>${matchScorePct}%</span>
                    </div>
                    <div class="match-bar-bg">
                        <div class="match-bar-fill ${barFillClass}" style="width: ${matchScorePct > 0 ? matchScorePct : 0}%"></div>
                    </div>
                </div>

                <div class="reason-bubble">
                    <i class="fa-solid fa-robot" style="margin-right: 0.4rem; color: var(--color-cyan);"></i>
                    <span>${rec.recommendation_reason}</span>
                </div>
            `;

            // Favorite toggle click listener
            const favBtn = card.querySelector('.fav-toggle-btn');
            favBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleFavorite({
                    title: rec.title,
                    category: rec.category,
                    difficulty: rec.difficulty
                });
                favBtn.classList.toggle('favorited');
                const icon = favBtn.querySelector('i');
                if (favBtn.classList.contains('favorited')) {
                    icon.className = 'fa-solid fa-heart';
                } else {
                    icon.className = 'fa-regular fa-heart';
                }
            });

            recommendationsGrid.appendChild(card);
        });
    }

    // ---------------------------------------------------------
    // 5. Visualizations & Graphs using Chart.js
    // ---------------------------------------------------------
    function renderCharts(recommendations) {
        const labels = recommendations.map(r => r.title.length > 20 ? r.title.substring(0, 20) + '...' : r.title);
        const scores = recommendations.map(r => Math.round(r.match_percentage * 100));
        
        // Destruct existing bar chart instance if present
        if (scoresChartInstance) {
            scoresChartInstance.destroy();
        }
        
        // Context 1: Bar Chart for similarity scores
        const ctxScores = document.getElementById('scores-chart').getContext('2d');
        scoresChartInstance = new Chart(ctxScores, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Match Similarity %',
                    data: scores,
                    backgroundColor: scores.map(s => s > 50 ? 'rgba(6, 182, 212, 0.7)' : 'rgba(99, 102, 241, 0.6)'),
                    borderColor: scores.map(s => s > 50 ? 'rgba(6, 182, 212, 1)' : 'rgba(99, 102, 241, 1)'),
                    borderWidth: 1.5,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#121829',
                        titleFont: { family: 'Space Grotesk' },
                        bodyFont: { family: 'Space Grotesk' },
                        borderWidth: 1,
                        borderColor: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#94a3b8', font: { size: 9, family: 'Space Grotesk' } }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#94a3b8', font: { family: 'Space Grotesk' } }
                    }
                }
            }
        });

        // Compute categories counts for Polar area chart
        const categoriesMap = {};
        recommendations.forEach(r => {
            categoriesMap[r.category] = (categoriesMap[r.category] || 0) + 1;
        });
        
        const catLabels = Object.keys(categoriesMap);
        const catCounts = Object.values(categoriesMap);

        // Destruct existing polar chart instance if present
        if (categoriesChartInstance) {
            categoriesChartInstance.destroy();
        }

        // Context 2: Polar Area Chart for category distribution
        const ctxCats = document.getElementById('categories-chart').getContext('2d');
        categoriesChartInstance = new Chart(ctxCats, {
            type: 'polarArea',
            data: {
                labels: catLabels,
                datasets: [{
                    data: catCounts,
                    backgroundColor: [
                        'rgba(99, 102, 241, 0.65)',
                        'rgba(6, 182, 212, 0.65)',
                        'rgba(168, 85, 247, 0.65)',
                        'rgba(234, 179, 8, 0.65)',
                        'rgba(34, 197, 94, 0.65)'
                    ],
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#94a3b8', font: { family: 'Space Grotesk', size: 9 } }
                    },
                    tooltip: {
                        backgroundColor: '#121829',
                        titleFont: { family: 'Space Grotesk' },
                        bodyFont: { family: 'Space Grotesk' }
                    }
                },
                scales: {
                    r: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { display: false }
                    }
                }
            }
        });
    }

    // ---------------------------------------------------------
    // 6. Interactive Tag Operations & Suggestions
    // ---------------------------------------------------------
    function renderPredefinedTags() {
        predefinedTagsContainer.innerHTML = '';
        PREDEFINED_TAGS_POOL.forEach(tag => {
            const isSelected = activeTags.includes(tag);
            if (!isSelected) {
                const span = document.createElement('span');
                span.className = 'tag-chip predefined-tag';
                span.textContent = tag;
                span.addEventListener('click', () => addTag(tag));
                predefinedTagsContainer.appendChild(span);
            }
        });
    }

    function renderActiveTags() {
        selectedTagsContainer.innerHTML = '';
        
        if (activeTags.length === 0) {
            selectedTagsContainer.innerHTML = '<span class="no-tags-prompt">No interests selected. Showing top courses.</span>';
            return;
        }

        activeTags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag-chip active-tag';
            span.innerHTML = `${tag} <i class="fa-solid fa-xmark"></i>`;
            span.addEventListener('click', () => removeTag(tag));
            selectedTagsContainer.appendChild(span);
        });
    }

    function addTag(tag) {
        const cleaned = tag.trim().toLowerCase();
        if (cleaned && !activeTags.includes(cleaned)) {
            activeTags.push(cleaned);
            renderActiveTags();
            renderPredefinedTags();
            fetchRecommendations();
        }
        interestSearchInput.value = '';
        suggestionsDropdown.classList.add('hidden');
    }

    function removeTag(tag) {
        activeTags = activeTags.filter(t => t !== tag);
        renderActiveTags();
        renderPredefinedTags();
        fetchRecommendations();
    }

    // Autocomplete Input Suggestions Trigger
    interestSearchInput.addEventListener('input', () => {
        const query = interestSearchInput.value.trim().toLowerCase();
        if (!query) {
            suggestionsDropdown.classList.add('hidden');
            return;
        }

        const matches = PREDEFINED_TAGS_POOL.filter(tag => 
            tag.includes(query) && !activeTags.includes(tag)
        );

        if (matches.length > 0) {
            suggestionsDropdown.innerHTML = '';
            matches.slice(0, 5).forEach(match => {
                const div = document.createElement('div');
                div.className = 'suggestion-item';
                div.textContent = match;
                div.addEventListener('click', () => addTag(match));
                suggestionsDropdown.appendChild(div);
            });
            suggestionsDropdown.classList.remove('hidden');
        } else {
            suggestionsDropdown.classList.add('hidden');
        }
    });

    // Handle pressing Enter inside input
    interestSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const text = interestSearchInput.value.trim();
            if (text) addTag(text);
        }
    });

    // Handle clicking Add Button
    addTagBtn.addEventListener('click', () => {
        const text = interestSearchInput.value.trim();
        if (text) addTag(text);
    });

    // Close dropdown on clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box-container')) {
            suggestionsDropdown.classList.add('hidden');
        }
    });

    // Top-N quantity select trigger
    topNSelect.addEventListener('change', () => {
        fetchRecommendations();
    });

    // ---------------------------------------------------------
    // 7. Favorites Panel Operations
    // ---------------------------------------------------------
    function toggleFavorite(course) {
        const existsIdx = favorites.findIndex(fav => fav.title === course.title);
        if (existsIdx > -1) {
            favorites.splice(existsIdx, 1);
        } else {
            favorites.push(course);
        }
        localStorage.setItem('nexusrec_favorites', JSON.stringify(favorites));
        renderFavorites();
    }

    function renderFavorites() {
        favoritesListContainer.innerHTML = '';
        favoritesBadge.textContent = favorites.length;

        if (favorites.length === 0) {
            favoritesListContainer.innerHTML = '<p class="empty-favorites-prompt">Click the heart on any card to save it for later.</p>';
            return;
        }

        favorites.forEach(fav => {
            const div = document.createElement('div');
            div.className = 'favorite-item';
            div.innerHTML = `
                <div class="favorite-info">
                    <span class="favorite-title" title="${fav.title}">${fav.title}</span>
                    <span class="favorite-meta">${fav.category} • ${fav.difficulty}</span>
                </div>
                <button class="remove-fav-btn" data-title="${fav.title}">
                    <i class="fa-solid fa-heart-crack"></i>
                </button>
            `;

            div.querySelector('.remove-fav-btn').addEventListener('click', () => {
                toggleFavorite(fav);
                // Also trigger card star states updates
                fetchRecommendations();
            });

            favoritesListContainer.appendChild(div);
        });
    }

    // ---------------------------------------------------------
    // 8. Loader Utility Helpers
    // ---------------------------------------------------------
    function showLoader() {
        loadingSpinner.classList.remove('hidden');
    }

    function hideLoader() {
        loadingSpinner.classList.add('hidden');
    }

    // Start App
    init();
});
