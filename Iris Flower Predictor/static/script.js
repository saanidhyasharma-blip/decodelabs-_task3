// Predefined list of typical Iris samples for testing
const SAMPLE_FLOWERS = [
    // Iris Setosa
    { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2, name: "Setosa" },
    { sepal_length: 4.9, sepal_width: 3.0, petal_length: 1.4, petal_width: 0.2, name: "Setosa" },
    { sepal_length: 4.7, sepal_width: 3.2, petal_length: 1.3, petal_width: 0.2, name: "Setosa" },
    // Iris Versicolor
    { sepal_length: 7.0, sepal_width: 3.2, petal_length: 4.7, petal_width: 1.4, name: "Versicolor" },
    { sepal_length: 6.4, sepal_width: 3.2, petal_length: 4.5, petal_width: 1.5, name: "Versicolor" },
    { sepal_length: 5.7, sepal_width: 2.8, petal_length: 4.1, petal_width: 1.3, name: "Versicolor" },
    // Iris Virginica
    { sepal_length: 6.3, sepal_width: 3.3, petal_length: 6.0, petal_width: 2.5, name: "Virginica" },
    { sepal_length: 7.2, sepal_width: 3.6, petal_length: 6.1, petal_width: 2.5, name: "Virginica" },
    { sepal_length: 6.5, sepal_width: 3.0, petal_length: 5.2, petal_width: 2.0, name: "Virginica" }
];

// Botanical descriptions
const SPECIES_DETAILS = {
    "Iris Setosa": {
        icon: "fa-seedling",
        description: "<strong>Iris Setosa Details:</strong> Typically characterized by short sepal claws and very small, undeveloped petals. It is native to arctic/sub-arctic regions, coastal dunes, and marshlands. Extremely cold-hardy."
    },
    "Iris Versicolor": {
        icon: "fa-leaf",
        description: "<strong>Iris Versicolor Details:</strong> Known as the blue flag iris. Characterized by violet-blue sepals featuring bright yellow/white bases. Commonly found in swamps, wet meadows, and river banks across North America."
    },
    "Iris Virginica": {
        icon: "fa-spa",
        description: "<strong>Iris Virginica Details:</strong> The Virginia iris. Endemic to southeastern coastal wetlands. Features dark green foliage and violet-blue sepals decorated with a prominent yellow pubescent spot."
    }
};

// Initialize Slider values and backgrounds on load
document.addEventListener('DOMContentLoaded', () => {
    // Sync slider value bubble readouts
    const sliders = document.querySelectorAll('input[type=range]');
    sliders.forEach(slider => {
        updateSliderLabel(slider);
    });
});

// Update range slider text bubble and track fill
function updateSliderLabel(slider) {
    const valueDisplay = document.getElementById(`${slider.id}_val`);
    if (valueDisplay) {
        valueDisplay.textContent = `${parseFloat(slider.value).toFixed(1)} cm`;
    }
    
    // Custom track background fill calculations
    const min = parseFloat(slider.min);
    const max = parseFloat(slider.max);
    const val = parseFloat(slider.value);
    const percentage = ((val - min) / (max - min)) * 100;
    
    // Set style variable for background track coloring
    slider.style.background = `linear-gradient(to right, var(--color-cyan) 0%, var(--color-cyan) ${percentage}%, rgba(255, 255, 255, 0.05) ${percentage}%, rgba(255, 255, 255, 0.05) 100%)`;
}

// Switch between dashboard tabs
function switchTab(tabName) {
    const predictorTab = document.getElementById('tab-predictor');
    const analyticsTab = document.getElementById('tab-analytics');
    const predictorBtn = document.getElementById('tab-predictor-btn');
    const analyticsBtn = document.getElementById('tab-analytics-btn');
    
    if (tabName === 'predictor') {
        predictorTab.classList.add('active');
        analyticsTab.classList.remove('active');
        predictorBtn.classList.add('active');
        analyticsBtn.classList.remove('active');
    } else {
        predictorTab.classList.remove('active');
        analyticsTab.classList.add('active');
        predictorBtn.classList.remove('active');
        analyticsBtn.classList.add('active');
    }
}

// Populate sliders with a random Iris sample
function generateRandomSample() {
    const randomIndex = Math.floor(Math.random() * SAMPLE_FLOWERS.length);
    const sample = SAMPLE_FLOWERS[randomIndex];
    
    // Animate inputs updating
    const features = ['sepal_length', 'sepal_width', 'petal_length', 'petal_width'];
    features.forEach(feature => {
        const slider = document.getElementById(feature);
        slider.value = sample[feature];
        updateSliderLabel(slider);
        
        // Add momentary highlight glow
        slider.parentElement.classList.add('flash-glow');
        setTimeout(() => {
            slider.parentElement.classList.remove('flash-glow');
        }, 800);
    });

    console.log(`Loaded random test sample: ${sample.name}`);
}

// POST prediction query to backend API
function predictSpecies() {
    // Gather values
    const payload = {
        sepal_length: parseFloat(document.getElementById('sepal_length').value),
        sepal_width: parseFloat(document.getElementById('sepal_width').value),
        petal_length: parseFloat(document.getElementById('petal_length').value),
        petal_width: parseFloat(document.getElementById('petal_width').value)
    };
    
    // UI state transitions
    const idleState = document.getElementById('result-idle');
    const loadingState = document.getElementById('result-loading');
    const completeState = document.getElementById('result-complete');
    const resultsContainer = document.getElementById('results-card-container');
    
    // Reset glows and states
    resultsContainer.className = 'glass-card results-card';
    idleState.classList.remove('active');
    loadingState.classList.add('active');
    completeState.classList.remove('active');
    
    // POST request with simulated pipeline latency for premium visual feel
    const startTime = Date.now();
    
    fetch('/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    })
    .then(response => {
        if (!response.ok) {
            return response.json().then(err => { throw new Error(err.error || "Server Error") });
        }
        return response.json();
    })
    .then(data => {
        const elapsed = Date.now() - startTime;
        const minimumLatency = 1200; // 1.2s minimum delay to showcase AI scanner effect
        const delay = Math.max(0, minimumLatency - elapsed);
        
        setTimeout(() => {
            renderPredictionResults(data);
        }, delay);
    })
    .catch(error => {
        console.error("Inference failed:", error);
        setTimeout(() => {
            // Revert back to idle and show error message
            loadingState.classList.remove('active');
            idleState.classList.add('active');
            alert(`Classification Error: ${error.message}`);
        }, 500);
    });
}

// Render inference outputs with typing animation
function renderPredictionResults(data) {
    const idleState = document.getElementById('result-idle');
    const loadingState = document.getElementById('result-loading');
    const completeState = document.getElementById('result-complete');
    const resultsContainer = document.getElementById('results-card-container');
    
    const titleEl = document.getElementById('prediction-title');
    const confidenceEl = document.getElementById('prediction-confidence');
    const iconEl = document.getElementById('species-icon');
    const descriptionEl = document.getElementById('botanical-description');
    
    loadingState.classList.remove('active');
    completeState.classList.add('active');
    
    const species = data.prediction; // e.g. "Iris Setosa"
    const confidence = data.confidence; // e.g. "97%"
    
    // Apply theme glows based on predicted class
    if (species.includes("Setosa")) {
        resultsContainer.classList.add('prediction-setosa');
    } else if (species.includes("Versicolor")) {
        resultsContainer.classList.add('prediction-versicolor');
    } else if (species.includes("Virginica")) {
        resultsContainer.classList.add('prediction-virginica');
    }
    
    // Set custom icon and botanical details
    const botanicalData = SPECIES_DETAILS[species] || { icon: "fa-seedling", description: "Unknown classification" };
    iconEl.className = `fa-solid ${botanicalData.icon}`;
    
    // Trigger typewriter animation for prediction text and confidence
    titleEl.textContent = "";
    confidenceEl.textContent = "";
    descriptionEl.innerHTML = "";
    
    typeWriter(species, titleEl, 60, () => {
        typeWriter(`Confidence: ${confidence}`, confidenceEl, 40, () => {
            // Set confidence value alone back on complete to align styling
            confidenceEl.textContent = confidence;
            // Reveal botanical description
            descriptionEl.innerHTML = botanicalData.description;
            descriptionEl.style.opacity = 0;
            descriptionEl.style.transition = "opacity 0.6s ease";
            setTimeout(() => {
                descriptionEl.style.opacity = 1;
            }, 100);
        });
    });
}

// Simple Typewriter helper
function typeWriter(text, element, speed, callback) {
    let i = 0;
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}
