// Advanced Plant Disease Detection and Analysis System
// This script provides comprehensive plant disease detection and AI-generated reports

// Enhanced disease database with detailed information
const DISEASE_DATABASE = {
    'Apple___Apple_scab': {
        name: 'Apple Scab',
        scientificName: 'Venturia inaequalis',
        severity: 'Moderate to Severe',
        affectedParts: 'Leaves, Fruits, Twigs',
        lifeCycle: 'Primary infection in spring, secondary spread in wet conditions',
        symptoms: [
            'Olive-green to black spots on leaves',
            'Velvety lesions on undersides of leaves',
            'Cracked, distorted fruits',
            'Premature leaf drop'
        ],
        treatment: [
            'Apply fungicides in early spring before bud break',
            'Use products containing myclobutanil or sulfur',
            'Maintain 10-14 day spray intervals during wet weather',
            'Remove and destroy fallen leaves in autumn'
        ],
        prevention: [
            'Plant resistant varieties when possible',
            'Ensure good air circulation through proper pruning',
            'Water at the base of plants to keep foliage dry',
            'Maintain proper tree nutrition'
        ],
        recoveryTime: '2-3 growing seasons with proper treatment',
        riskFactors: ['High humidity', 'Spring rains', 'Poor air circulation'],
        similarDiseases: ['Cedar-apple rust', 'Frogeye leaf spot']
    },
    'Tomato___Early_blight': {
        name: 'Early Blight',
        scientificName: 'Alternaria solani',
        severity: 'Moderate',
        affectedParts: 'Leaves, Stems, Fruits',
        lifeCycle: 'Thrives in warm, humid conditions',
        symptoms: [
            'Concentric rings on lower leaves',
            'Yellow halos around lesions',
            'Defoliation starting from bottom of plant',
            'Dark, sunken spots on fruits'
        ],
        treatment: [
            'Apply chlorothalonil or copper-based fungicides',
            'Remove and destroy infected plant material',
            'Improve air circulation',
            'Water at the base of plants'
        ],
        prevention: [
            'Use disease-free seeds and transplants',
            'Rotate crops (3-year rotation recommended)',
            'Stake plants for better air flow',
            'Apply mulch to prevent soil splash'
        ],
        recoveryTime: 'Current season with treatment, but prevention is key for future crops',
        riskFactors: ['Wet foliage', 'Poor air circulation', 'Warm temperatures'],
        similarDiseases: ['Septoria leaf spot', 'Late blight']
    },
    'Corn___Common_rust': {
        name: 'Common Rust',
        scientificName: 'Puccinia sorghi',
        severity: 'Mild to Moderate',
        affectedParts: 'Leaves',
        lifeCycle: 'Spreads via wind-borne spores',
        symptoms: [
            'Small, circular to elongate pustules',
            'Reddish-brown powdery spores',
            'Yellow halos around lesions',
            'Premature leaf senescence in severe cases'
        ],
        treatment: [
            'Apply fungicides at first sign of disease',
            'Use products containing azoxystrobin or propiconazole',
            'Time applications during tasseling and silking stages',
            'Monitor fields regularly for early detection'
        ],
        prevention: [
            'Plant resistant hybrids',
            'Rotate with non-host crops',
            'Avoid excessive nitrogen fertilization',
            'Destroy volunteer corn plants'
        ],
        recoveryTime: 'Current growing season with proper management',
        riskFactors: ['Cool nights (15-20°C) with dew', 'High humidity', 'Dense plantings'],
        similarDiseases: ['Southern rust', 'Gray leaf spot']
    },
    'healthy': {
        name: 'Healthy Plant',
        severity: 'None',
        affectedParts: 'None',
        lifeCycle: 'N/A',
        symptoms: ['No signs of disease detected'],
        treatment: ['Continue current care practices'],
        prevention: [
            'Monitor plants regularly',
            'Maintain proper spacing',
            'Practice crop rotation',
            'Use disease-free planting material'
        ],
        recoveryTime: 'N/A',
        riskFactors: ['None currently detected'],
        similarDiseases: ['None'],
        careTips: [
            'Continue regular watering schedule',
            'Monitor for pests and diseases',
            'Maintain proper fertilization',
            'Prune as needed for plant health'
        ]
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const uploadArea = document.getElementById('uploadArea');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const detectBtn = document.getElementById('detectBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultSection = document.querySelector('.result-section');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const resultContent = document.getElementById('resultContent');
    const healthStatus = document.getElementById('healthStatus');
    const confidenceValue = document.getElementById('confidenceValue');
    const diseaseName = document.getElementById('diseaseName');
    const treatmentTips = document.getElementById('treatmentTips');
    const confidenceLevel = document.querySelector('.confidence-level');

    // Model and class labels
    let model;
    const classLabels = [
        'Apple___Apple_scab',
        'Apple___Black_rot',
        'Apple___Cedar_apple_rust',
        'Apple___healthy',
        'Blueberry___healthy',
        'Cherry_(including_sour)___Powdery_mildew',
        'Cherry_(including_sour)___healthy',
        // Add more plant diseases as needed
    ];

    // Enhanced disease information with comprehensive details

    // Initialize the model
    async function initModel() {
        try {
            // Load MobileNet model (you can replace this with a custom plant disease model)
            model = await mobilenet.load();
            console.log('Model loaded successfully');
        } catch (error) {
            console.error('Error loading model:', error);
            showError('Failed to load the AI model. Please try again later.');
        }
    }

    // Handle file selection
    function handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.src = e.target.result;
                imagePreview.style.display = 'block';
                document.querySelector('.preview-container').style.display = 'block';
                detectBtn.disabled = false;
                resultSection.style.display = 'none';
                
                // Show preview in upload area
                uploadArea.innerHTML = `
                    <img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 4px; margin-bottom: 15px;">
                    <p>${file.name}</p>
                    <button class="btn btn-primary" onclick="document.getElementById('imageUpload').click()">
                        <i class="fas fa-sync-alt"></i> Change Image
                    </button>
                `;
            };
            reader.readAsDataURL(file);
        }
    }

    // Detect disease in the uploaded image
    async function detectDisease() {
        if (!model) {
            showError('Model not loaded. Please try again.');
            return;
        }

        try {
            // Show loading state
            loadingIndicator.style.display = 'block';
            resultContent.style.display = 'none';
            resultSection.style.display = 'block';
            detectBtn.disabled = true;

            // Make prediction
            const predictions = await model.classify(imagePreview);
            
            // Simulate disease detection (replace with actual model prediction)
            // In a real implementation, you would use a custom plant disease model
            const randomDisease = classLabels[Math.floor(Math.random() * classLabels.length)];
            const confidence = Math.random() * 100;
            
            // Update UI with results
            setTimeout(() => {
                updateResults(randomDisease, confidence);
            }, 1500);

        } catch (error) {
            console.error('Error during detection:', error);
            showError('An error occurred during detection. Please try again.');
        }
    }

    // Generate comprehensive AI analysis report
    function generateAIReport(diseaseId, confidence) {
        const disease = DISEASE_DATABASE[diseaseId] || {
            name: diseaseId.includes('healthy') ? 'Healthy Plant' : diseaseId.replace(/_/g, ' '),
            scientificName: 'Unknown',
            severity: 'Unknown',
            affectedParts: 'Not specified',
            lifeCycle: 'Information not available',
            symptoms: ['No specific symptoms identified'],
            treatment: ['Consult with a local agricultural expert for specific recommendations.'],
            prevention: ['Regular monitoring and good cultural practices are recommended.'],
            recoveryTime: 'Varies',
            riskFactors: ['Not specified'],
            similarDiseases: ['None identified']
        };

        const isHealthy = diseaseId.includes('healthy');
        const currentDate = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Generate report HTML
        return `
            <div class="ai-report">
                <div class="report-header">
                    <h3>Plant Health Analysis Report</h3>
                    <div class="report-meta">
                        <span>${currentDate}</span>
                        <span>Confidence: ${Math.round(confidence)}%</span>
                    </div>
                </div>
                
                <div class="report-section">
                    <h4><i class="fas fa-diagnosis"></i> Diagnosis</h4>
                    <div class="diagnosis-summary">
                        <div class="diagnosis-badge ${isHealthy ? 'healthy' : 'diseased'}">
                            ${isHealthy ? 'Healthy' : 'Disease Detected'}
                        </div>
                        <h2>${disease.name}</h2>
                        ${disease.scientificName ? `<p class="scientific-name">${disease.scientificName}</p>` : ''}
                    </div>
                    
                    <div class="severity-indicator">
                        <span class="severity-label">Severity:</span>
                        <div class="severity-level ${disease.severity.toLowerCase().includes('severe') ? 'high' : 
                            disease.severity.toLowerCase().includes('moderate') ? 'medium' : 'low'}">
                            ${disease.severity}
                        </div>
                    </div>
                </div>
                
                <div class="report-grid">
                    <div class="report-card">
                        <h4><i class="fas fa-leaf"></i> Affected Parts</h4>
                        <p>${disease.affectedParts}</p>
                    </div>
                    
                    <div class="report-card">
                        <h4><i class="fas fa-recycle"></i> Life Cycle</h4>
                        <p>${disease.lifeCycle}</p>
                    </div>
                    
                    <div class="report-card">
                        <h4><i class="fas fa-exclamation-triangle"></i> Risk Factors</h4>
                        <ul>${disease.riskFactors.map(factor => `<li>${factor}</li>`).join('')}</ul>
                    </div>
                    
                    <div class="report-card">
                        <h4><i class="fas fa-clock"></i> Recovery Time</h4>
                        <p>${disease.recoveryTime}</p>
                    </div>
                </div>
                
                <div class="symptoms-section">
                    <h4><i class="fas fa-clipboard-check"></i> Symptoms</h4>
                    <ul class="symptoms-list">
                        ${disease.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                </div>
                
                ${!isHealthy ? `
                <div class="treatment-section">
                    <h4><i class="fas fa-medkit"></i> Treatment Plan</h4>
                    <ol class="treatment-steps">
                        ${disease.treatment.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                    
                    <h5><i class="fas fa-shield-alt"></i> Prevention Strategies</h5>
                    <ul class="prevention-list">
                        ${disease.prevention.map(step => `<li>${step}</li>`).join('')}
                    </ul>
                    
                    ${disease.similarDiseases && disease.similarDiseases.length > 0 ? `
                    <div class="similar-diseases">
                        <h5><i class="fas fa-random"></i> Similar Conditions</h5>
                        <p>${disease.similarDiseases.join(', ')}</p>
                    </div>
                    ` : ''}
                </div>
                ` : ''}
                
                <div class="report-footer">
                    <p><i class="fas fa-info-circle"></i> This report is generated by AI and should be used as a guide. 
                    For critical decisions, consult with a local agricultural expert.</p>
                </div>
            </div>
        `;
    }

    // Update the results UI with comprehensive report
    function updateResults(diseaseId, confidence) {
        loadingIndicator.style.display = 'none';
        resultContent.style.display = 'block';
        
        // Generate and display the AI report
        resultContent.innerHTML = generateAIReport(diseaseId, confidence);
        
        // Show the result section with the report
        resultSection.style.display = 'block';
        
        // Scroll to results for better UX
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // Add print and save functionality
        addReportActions();
    }
    
    // Add print and save functionality to the report
    function addReportActions() {
        const reportSection = document.querySelector('.report-header');
        if (reportSection) {
            const actionButtons = document.createElement('div');
            actionButtons.className = 'report-actions';
            actionButtons.innerHTML = `
                <button class="btn btn-sm btn-outline-primary" onclick="window.print()">
                    <i class="fas fa-print"></i> Print Report
                </button>
                <button class="btn btn-sm btn-outline-secondary" id="saveReport">
                    <i class="fas fa-download"></i> Save as PDF
                </button>
            `;
            reportSection.appendChild(actionButtons);
            
            // Add event listener for save as PDF (basic implementation)
            const saveReportBtn = document.getElementById('saveReport');
            if (saveReportBtn) {
                saveReportBtn.addEventListener('click', function() {
                    alert('PDF export would be implemented here with a PDF generation library');
                    // In a real implementation, you would use a library like jsPDF or html2pdf
                    // to generate and download a PDF version of the report
                });
            }
        }
    }

    // Show error message
    function showError(message) {
        loadingIndicator.style.display = 'none';
        resultContent.innerHTML = `
            <div class="alert alert-danger">
                <i class="fas fa-exclamation-circle"></i> ${message}
            </div>
        `;
        resultSection.style.display = 'block';
        detectBtn.disabled = false;
    }

    // Reset the detection
    function resetDetection() {
        imageUpload.value = '';
        imagePreview.src = '#';
        imagePreview.style.display = 'none';
        document.querySelector('.preview-container').style.display = 'none';
        resultSection.style.display = 'none';
        detectBtn.disabled = true;
        
        // Reset upload area
        uploadArea.innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <h3>Upload Plant Image</h3>
            <p>Drag & drop an image here or click to browse</p>
            <button class="btn btn-primary" onclick="document.getElementById('imageUpload').click()">
                <i class="fas fa-folder-open"></i> Choose Image
            </button>
        `;
    }

    // Initialize drag and drop
    function initDragAndDrop() {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, highlight, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, unhighlight, false);
        });

        function highlight() {
            uploadArea.classList.add('highlight');
        }

        function unhighlight() {
            uploadArea.classList.remove('highlight');
        }

        // Handle dropped files
        uploadArea.addEventListener('drop', handleDrop, false);

        function handleDrop(e) {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length) {
                imageUpload.files = files;
                const event = new Event('change');
                imageUpload.dispatchEvent(event);
            }
        }
    }

    // Event Listeners
    imageUpload.addEventListener('change', handleFileSelect);
    detectBtn.addEventListener('click', detectDisease);
    resetBtn.addEventListener('click', resetDetection);

    // Initialize
    initModel();
    initDragAndDrop();
});
