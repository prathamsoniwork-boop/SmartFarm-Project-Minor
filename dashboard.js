// dashboard.js

// Initialize Dashboard with AI Data
async function initializeDashboard() {
    try {
        // Show loading state
        document.body.classList.add('loading');
        
        // Get all data in parallel
        const [profile, stats, recommendations, marketPrices, activities] = await Promise.all([
            dashboardService.getUserProfile(),
            dashboardService.getFarmStats(),
            dashboardService.getAIRecommendations(),
            dashboardService.getMarketPrices(),
            dashboardService.getRecentActivities()
        ]);
        
        // Update user profile section
        updateUserProfile(profile);
        
        // Update stats grid
        updateStatsGrid(stats);
        
        // Update AI recommendations
        updateAIRecommendations(recommendations);
        
        // Update market prices (if on market page)
        if (document.getElementById('market')) {
            updateMarketPrices(marketPrices);
        }
        
        // Update recent activities (if on home page)
        if (document.getElementById('home')) {
            updateRecentActivities(activities);
        }
        
        // Update weather widget in header
        updateHeaderWeather(stats);
        
        // Update date in header
        updateCurrentDate();
        
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showError('Failed to load dashboard data. Please try again later.');
    } finally {
        // Remove loading state
        document.body.classList.remove('loading');
    }
}

// Update user profile section
function updateUserProfile(profile) {
    // Always use localStorage values first, then fall back to profile data, then defaults
    const userName = localStorage.getItem('userName') || profile?.name || 'Farmer';
    const userLocation = localStorage.getItem('userLocation') || profile?.location || 'Your Location';
    const mobileNumber = localStorage.getItem('loggedInUser') || '';
    
    // Save back to localStorage to ensure persistence
    if (localStorage.getItem('userName') !== userName) {
        localStorage.setItem('userName', userName);
    }
    if (localStorage.getItem('userLocation') !== userLocation) {
        localStorage.setItem('userLocation', userLocation);
    }
    
    // Update all user name elements
    const welcomeName = document.querySelector('.welcome-header h1');
    if (welcomeName) {
        welcomeName.textContent = `Welcome, ${userName}!`;
    }
    
    // Update all location elements
    const locationElement = document.querySelector('.welcome-header p');
    if (locationElement) {
        locationElement.textContent = `${userLocation} • ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
    }
    
    // Update sidebar user info if it exists
    const sidebarName = document.querySelector('.sidebar-user .user-name');
    const sidebarLocation = document.querySelector('.sidebar-user .user-location');
    const avatar = document.querySelector('.sidebar-user .avatar');
    
    if (sidebarName) sidebarName.textContent = userName;
    if (sidebarLocation) sidebarLocation.textContent = userLocation;
    if (avatar) {
        const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase();
        avatar.textContent = initials || 'F';
    }
    
    // Update profile header section
    const profileAvatar = document.querySelector('.profile-avatar');
    if (profileAvatar) {
        const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase();
        profileAvatar.textContent = initials || 'F';
    }
    
    // Update profile header with name and farmer ID
    const profileName = document.querySelector('.profile-header-info h2');
    const farmerIdElement = document.querySelector('.profile-header-info p');
    
    if (profileName) profileName.textContent = userName || 'Farmer';
    if (farmerIdElement) {
        // Generate a simple farmer ID using first 4 chars of name + last 4 of mobile
        const mobileNumber = localStorage.getItem('userMobile') || '';
        const farmerId = `FARM${userName.substring(0, 4).toUpperCase()}${mobileNumber.slice(-4)}`;
        farmerIdElement.textContent = `Farmer ID: ${farmerId}`;
    }
    
    // Update profile details section
    const fullNameElement = document.querySelector('.profile-details-card .info-grid div:nth-child(1) p');
    const mobileElement = document.querySelector('.profile-details-card .info-grid div:nth-child(2) p');
    const villageElement = document.querySelector('.profile-details-card .info-grid div:nth-child(3) p');
    const districtElement = document.querySelector('.profile-details-card .info-grid div:nth-child(4) p');
    const landAreaElement = document.querySelector('.profile-details-card .info-grid div:nth-child(5) p');
    const languageElement = document.querySelector('.profile-details-card .info-grid div:nth-child(6) p');
    const createdAtElement = document.querySelector('.profile-details-card .info-grid div:nth-child(7) p');

    const [village, district] = userLocation.includes(',') ? 
        userLocation.split(',').map(s => s.trim()) : 
        [userLocation, ''];
    
    // Get user data from localStorage or use defaults
    const landArea = localStorage.getItem('userLandArea') || '20';
    const language = localStorage.getItem('userLanguage') || 'English';
    const createdAt = localStorage.getItem('userCreatedAt') || new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    if (fullNameElement) fullNameElement.textContent = userName;
    if (mobileElement) mobileElement.textContent = mobileNumber || 'Not provided';
    if (villageElement) villageElement.textContent = village || 'Not provided';
    if (districtElement) districtElement.textContent = district || 'Not provided';
    if (landAreaElement) landAreaElement.textContent = `${landArea} acres`;
    if (languageElement) languageElement.textContent = language;
    if (createdAtElement) createdAtElement.textContent = createdAt;
    
    // Update crops display in both sections
    const userCrops = profile.crops && profile.crops.length > 0 ? profile.crops : ['Wheat', 'Rice', 'Tomato', 'Chickpea'];
    
    // Update 'Your Crops' section
    const yourCropsContainer = document.querySelector('.your-crops .crop-tags');
    if (yourCropsContainer) {
        yourCropsContainer.innerHTML = userCrops
            .map(crop => `<span>${crop}</span>`)
            .join('');
    }
    
    // Update summary cards
    const villageSummary = document.querySelector('.summary-cards-grid .summary-card:nth-child(1) .summary-value');
    const cropsSummary = document.querySelector('.summary-cards-grid .summary-card:nth-child(2) .summary-value');
    const acresSummary = document.querySelector('.summary-cards-grid .summary-card:nth-child(3) .summary-value');
    
    if (villageSummary) villageSummary.textContent = village || '--';
    if (cropsSummary) cropsSummary.textContent = userCrops.length || '--';
    if (acresSummary) acresSummary.textContent = landArea || '--';
    
    // Update 'Primary Crops' section
    const primaryCropsContainer = document.querySelector('.profile-section .crop-tags');
    if (primaryCropsContainer) {
        primaryCropsContainer.innerHTML = userCrops
            .map(crop => `<span>${crop}</span>`)
            .join('');
    }
}

// Update stats grid
function updateStatsGrid(stats) {
    const statCards = document.querySelectorAll('.stat-card');
    const profile = dashboardService.getUserProfile();
    
    if (statCards.length > 0) {
        // Update total land
        statCards[0].querySelector('.stat-value').textContent = `${stats.totalLand} acres`;
        
        // Update number of crops - use the count from the profile
        statCards[1].querySelector('.stat-value').textContent = profile.cropsCount || stats.activeCrops || 4;
        
        // Update temperature
        statCards[2].querySelector('.stat-value').textContent = `${stats.temperature}°C`;
        
        // Update rain probability
        statCards[3].querySelector('.stat-value').textContent = `${stats.rainProbability}%`;
    }
}

// Update AI recommendations
function updateAIRecommendations(recommendation) {
    const aiCard = document.querySelector('.ai-recommendation');
    if (!aiCard) return;
    
    const titleElement = aiCard.querySelector('.ai-title');
    const messageElement = aiCard.querySelector('.ai-message');
    const confidenceBar = document.querySelector('.progress-fill');
    
    if (titleElement) titleElement.textContent = recommendation.title;
    if (messageElement) messageElement.textContent = recommendation.message;
    if (confidenceBar) confidenceBar.style.width = `${recommendation.confidence}%`;
    
    // Update confidence percentage
    const confidencePercent = document.querySelector('.confidence-bar span');
    if (confidencePercent) confidencePercent.textContent = `${recommendation.confidence}%`;
    
    // Update actions if any
    const actionsContainer = document.querySelector('.ai-actions');
    if (actionsContainer) {
        actionsContainer.innerHTML = '';
        if (recommendation.actions && recommendation.actions.length > 0) {
            recommendation.actions.forEach(action => {
                const actionElement = document.createElement('div');
                actionElement.className = 'ai-action';
                actionElement.innerHTML = `
                    <i class="fas fa-${action.icon}"></i>
                    <span>${action.text}</span>
                `;
                actionsContainer.appendChild(actionElement);
            });
        }
    }
}

// Update market prices
function updateMarketPrices(prices) {
    const marketGrid = document.querySelector('.market-grid');
    if (!marketGrid) return;
    
    marketGrid.innerHTML = prices.map(item => `
        <div class="market-item">
            <div class="market-crop">${item.crop}</div>
            <div class="market-price">₹${item.price}/<small>${item.unit}</small></div>
            <div class="market-trend ${item.trend}">
                <i class="fas fa-arrow-${item.trend}"></i> ${item.trendAmount}%
            </div>
            <div class="market-location">${item.market}</div>
        </div>
    `).join('');
}

// Update recent activities
function updateRecentActivities(activities) {
    const activitiesContainer = document.querySelector('.recent-activities');
    if (!activitiesContainer) return;
    
    activitiesContainer.innerHTML = activities.map(activity => `
        <div class="activity-item ${activity.priority ? 'priority-' + activity.priority : ''}">
            <div class="activity-icon">
                <i class="fas fa-${activity.icon}"></i>
            </div>
            <div class="activity-details">
                <div class="activity-message">${activity.message}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// Update weather in header
async function updateHeaderWeather(stats) {
    const tempElement = document.querySelector('.header-weather .temp');
    const conditionElement = document.querySelector('.header-weather .condition');
    const locationElement = document.querySelector('.header-weather .location');
    
    try {
        // Get user location from localStorage first, then fall back to profile
        const userLocation = localStorage.getItem('userLocation') || 'Your Location';
        const weather = await dashboardService.getCurrentWeather(userLocation);
        
        if (tempElement) {
            tempElement.textContent = `${Math.round(weather.temperature)}°`;
        }
        if (conditionElement) {
            conditionElement.textContent = weather.condition;
        }
        if (locationElement) {
            locationElement.textContent = userLocation;
        }
    } catch (error) {
        console.error('Error updating header weather:', error);
        // Fallback to basic stats if there's an error
        if (tempElement) tempElement.textContent = `${stats.temperature}°C`;
        if (conditionElement) {
            const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Thunderstorm'];
            const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
            conditionElement.textContent = randomCondition;
        }
    }
}

// Update current date
function updateCurrentDate() {
    const dateElements = document.querySelectorAll('.current-date');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const today = new Date().toLocaleDateString('en-US', options);
    
    dateElements.forEach(el => {
        el.textContent = today;
    });
}

// Show error message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'close-btn';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = () => errorDiv.remove();
    
    errorDiv.appendChild(closeBtn);
    document.body.insertBefore(errorDiv, document.body.firstChild);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.remove();
        }
    }, 5000);
}

// Add CSS for loading state
const style = document.createElement('style');
style.textContent = `
    .loading {
        position: relative;
        pointer-events: none;
    }
    .loading::after {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.7);
        z-index: 1000;
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .loading::before {
        content: 'Loading...';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1001;
        background: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 4px;
        font-weight: bold;
    }
    .error-message {
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #ff4444;
        color: white;
        padding: 10px 20px;
        border-radius: 4px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
    }
    .close-btn {
        background: none;
        border: none;
        color: white;
        margin-left: 15px;
        cursor: pointer;
        font-size: 1.2em;
    }
    .ai-actions {
        margin-top: 15px;
    }
    .ai-action {
        display: flex;
        align-items: center;
        margin: 8px 0;
        padding: 8px 12px;
        background: #f8f9fa;
        border-radius: 4px;
        font-size: 0.9em;
    }
    .ai-action i {
        margin-right: 10px;
        color: #4CAF50;
    }
`;
document.head.appendChild(style);

// AI Dashboard Service
const dashboardService = {
    // Get user profile data
    async getUserProfile() {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // Get user data from localStorage or use defaults
        const userName = localStorage.getItem('userName') || 'Farmer';
        const userLocation = localStorage.getItem('userLocation') || 'Your Location';
        const landArea = localStorage.getItem('userLandArea') || '20';
        const userCrops = JSON.parse(localStorage.getItem('userCrops') || '[]');
        const cropsCount = userCrops.length > 0 ? userCrops.length : 4; // Default to 4 if no crops selected
        
        return {
            name: userName,
            location: userLocation,
            totalLand: `${landArea} acres`,
            crops: userCrops.length > 0 ? userCrops : ['Wheat', 'Soybean', 'Chickpea', 'Tomato'],
            cropsCount: cropsCount,
            lastIrrigation: '2 days ago',
            nextHarvest: '45 days',
            soilType: 'Black Cotton Soil',
            soilPh: 7.2,
            soilMoisture: 'Optimal',
            farmSize: parseFloat(landArea) || 20, // in acres
            experience: 5, // years
            preferredCrops: ['Wheat', 'Soybean', 'Chickpea', 'Tomato'],
            farmEquipment: ['Tractor', 'Sprinkler System', 'Harvester']
        };
    },
    
    // Get farm statistics
    async getFarmStats() {
        const profile = await this.getUserProfile();
        const weather = await weatherService.getCurrentWeather(profile.location);
        
        // Generate crop health based on weather and random factors
        const cropHealth = Math.max(60, 100 - (weather.rainChance > 70 ? 15 : 0) - (weather.temperature > 35 ? 10 : 0) + (Math.random() * 10 - 5));
        
        // Update the weather location in the UI
        const userLocation = localStorage.getItem('userLocation') || 'Your Location';
        const locationElements = document.querySelectorAll('.weather-location, .header-weather .location');
        locationElements.forEach(el => {
            if (el) el.textContent = userLocation;
        });
        
        return {
            totalLand: profile.farmSize,
            activeCrops: profile.crops.length,
            cropHealth: Math.round(cropHealth),
            soilMoisture: weather.rainChance > 50 ? 'High' : weather.rainChance > 20 ? 'Optimal' : 'Low',
            lastIrrigation: profile.lastIrrigation,
            nextHarvest: profile.nextHarvest,
            soilType: profile.soilType,
            soilPh: profile.soilPh,
            temperature: weather.temperature,
            condition: weather.condition,
            rainProbability: weather.rainChance,
            windSpeed: weather.windSpeed,
            humidity: weather.humidity,
            location: profile.location
        };
    },
    
    // Get AI recommendations based on current conditions
    async getAIRecommendations() {
        const stats = await this.getFarmStats();
        const profile = await this.getUserProfile();
        const weather = await weatherService.getCurrentWeather(profile.location);
        const month = new Date().getMonth();
        const season = month >= 2 && month <= 5 ? 'Summer' : 
                      month >= 6 && month <= 9 ? 'Monsoon' : 'Winter';
        
        // Base recommendations on current conditions
        let recommendation = {
            title: 'Optimal Conditions',
            message: 'Weather conditions are favorable for your crops. No immediate action needed.',
            confidence: 85,
            priority: 'low',
            actions: []
        };
        
        // Weather-based recommendations
        if (weather.rainChance > 70) {
            recommendation.actions.push({
                icon: 'umbrella',
                text: 'Heavy rain expected. Ensure proper drainage in your fields.'
            });
        }
        
        if (weather.temperature > 35) {
            recommendation.actions.push({
                icon: 'temperature-high',
                text: 'High temperature alert. Consider additional irrigation.'
            });
        }
        
        // Season-based recommendations
        if (season === 'Monsoon') {
            recommendation.actions.push({
                icon: 'cloud-rain',
                text: 'Monsoon season. Check for waterlogging and pest infestations.'
            });
        } else if (season === 'Summer') {
            recommendation.actions.push({
                icon: 'sun',
                text: 'Summer season. Ensure adequate water supply for crops.'
            });
        }
        
        // Crop-specific recommendations
        const cropRecs = {
            'Wheat': 'Apply nitrogen-rich fertilizer during tillering stage.',
            'Soybean': 'Monitor for yellow mosaic virus symptoms.',
            'Chickpea': 'Check for pod borer infestation.',
            'Tomato': 'Watch for early blight symptoms in leaves.'
        };
        
        const userCrops = (await this.getUserProfile()).crops;
        userCrops.forEach(crop => {
            if (cropRecs[crop]) {
                recommendation.actions.push({
                    icon: 'seedling',
                    text: `${crop}: ${cropRecs[crop]}`
                });
            }
        });
        
        // Update recommendation based on conditions
        if (recommendation.actions.length > 0) {
            recommendation.title = 'Action Required';
            recommendation.message = 'Attention needed for the following items:';
            recommendation.priority = 'high';
            recommendation.confidence = 92;
        }
        
        return recommendation;
    },
    
    // Get market prices (simulated)
    async getMarketPrices() {
        const crops = ['Wheat', 'Soybean', 'Chickpea', 'Tomato'];
        const markets = ['Mhow Mandi', 'Indore APMC', 'Dewas Market'];
        
        return crops.map(crop => {
            const basePrice = {
                'Wheat': 2100,
                'Soybean': 3800,
                'Chickpea': 5200,
                'Tomato': 1800
            }[crop] || 2000;
            
            // Add some random variation
            const price = basePrice + (Math.random() * 200 - 100);
            
            return {
                crop,
                price: Math.round(price),
                unit: 'quintal',
                market: markets[Math.floor(Math.random() * markets.length)],
                trend: Math.random() > 0.5 ? 'up' : 'down',
                trendAmount: Math.round(Math.random() * 5) + 1
            };
        });
    },
    
    // Get recent activities
    async getRecentActivities() {
        return [
            { 
                id: 1, 
                type: 'irrigation', 
                message: 'Field A irrigation completed', 
                time: '2 hours ago',
                icon: 'tint'
            },
            { 
                id: 2, 
                type: 'pest', 
                message: 'Pest alert: Aphids detected in Tomato field', 
                time: '1 day ago',
                icon: 'bug',
                priority: 'high'
            },
            { 
                id: 3, 
                type: 'weather', 
                message: 'Heavy rain expected tomorrow', 
                time: '1 day ago',
                icon: 'cloud-rain'
            },
            { 
                id: 4, 
                type: 'harvest', 
                message: 'Wheat harvest scheduled in 2 weeks', 
                time: '3 days ago',
                icon: 'calendar-alt'
            },
            { 
                id: 5, 
                type: 'market', 
                message: 'Soybean prices increased by 3%', 
                time: '4 days ago',
                icon: 'chart-line',
                priority: 'medium'
            }
        ];
    }
};

// dashboard.js

// Store refresh interval ID
let refreshInterval;

// Function to refresh weather data
function refreshWeatherData() {
    // If we're on the weather tab or dashboard, refresh the data
    const activeTab = document.querySelector('.nav-item.active');
    if (activeTab && (activeTab.getAttribute('data-page') === 'weather' || activeTab.getAttribute('data-page') === 'home')) {
        initializeDashboard();
    }
}

// Function to start auto-refresh
function startAutoRefresh() {
    // Clear any existing interval
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
    
    // Set up new interval (50 seconds)
    refreshInterval = setInterval(refreshWeatherData, 50000);
    
    // Also refresh immediately
    refreshWeatherData();
    
    // Show notification about auto-refresh
    console.log('Auto-refresh started. Weather data will update every 50 seconds.');
}

// Initialize dashboard when DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const loggedInUser = localStorage.getItem('loggedInUser');
    
    // Redirect to login if not authenticated
    if (!loggedInUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Initialize the dashboard
    initializeDashboard();
    
    // Start auto-refresh
    startAutoRefresh();
    
    // Set up refresh button if it exists
    const refreshBtn = document.querySelector('.btn-refresh');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function(e) {
            e.preventDefault();
            initializeDashboard();
            
            // Show refresh feedback
            const originalText = refreshBtn.innerHTML;
            refreshBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Refreshing...';
            
            // Reset button text after 2 seconds
            setTimeout(() => {
                refreshBtn.innerHTML = originalText;
            }, 2000);
        });
    }
    
    // Set up tab switching to refresh data when switching to a tab
    const tabLinks = document.querySelectorAll('.nav-item:not(.logout)');
    tabLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Small delay to allow the tab to switch
            setTimeout(() => {
                initializeDashboard();
                // Restart auto-refresh when switching tabs
                startAutoRefresh();
            }, 100);
        });
    });
    
    // Add auto-refresh indicator to the UI
    const header = document.querySelector('.page-title-header');
    if (header) {
        const refreshIndicator = document.createElement('div');
        refreshIndicator.className = 'auto-refresh-indicator';
        refreshIndicator.innerHTML = '<i class="fas fa-sync-alt"></i> Auto-refreshing every 50 seconds';
        refreshIndicator.style.cssText = 'font-size: 0.8em; color: #666; margin-top: 5px; display: flex; align-items: center;';
        refreshIndicator.querySelector('i').style.marginRight = '5px';
        
        // Only add to weather and home pages
        const page = window.location.hash.substring(1) || 'home';
        if (page === 'weather' || page === 'home') {
            header.appendChild(refreshIndicator);
        }
    }
});

// AI Weather Service
const weatherService = {
    // Get current weather data (AI-generated based on location and time)
    async getCurrentWeather(location) {
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 500));
            
            // Get user profile for location-specific adjustments
            const profile = await dashboardService.getUserProfile();
            const now = new Date();
            const hour = now.getHours();
            const month = now.getMonth();
            
            // Get location from localStorage first, then fall back to profile location
            const userLocation = localStorage.getItem('userLocation') || (profile?.location || 'Your Location');
            
            // Base weather conditions based on season and time of day
            let baseTemp, condition, humidity, windSpeed, rainChance, visibility;
            
            // Adjust weather based on location (simplified for India)
            const locationStr = userLocation.toLowerCase();
            const isNorthern = locationStr.includes('north') || 
                             locationStr.includes('haryana') ||
                             locationStr.includes('punjab');
            const isCoastal = locationStr.includes('mumbai') || 
                            locationStr.includes('chennai') ||
                            locationStr.includes('kolkata');
            
            // Season-based variations with location adjustments
            const isWinter = month >= 10 || month <= 1; // Nov-Feb
            const isSummer = month >= 3 && month <= 5;  // Mar-May
            const isMonsoon = month >= 6 && month <= 9; // Jun-Sep
            
            if (isWinter) {
                baseTemp = isNorthern ? 5 + Math.random() * 10 : 12 + Math.random() * 8; // Colder in north
                condition = Math.random() > 0.7 ? (isNorthern ? 'Foggy' : 'Cloudy') : 'Sunny';
                humidity = isCoastal ? 60 + Math.random() * 30 : 40 + Math.random() * 30;
                windSpeed = isCoastal ? 10 + Math.random() * 15 : 5 + Math.random() * 10;
                rainChance = isCoastal ? Math.random() * 30 : Math.random() * 20;
                visibility = isNorthern ? 2 + Math.random() * 10 : 8 + Math.random() * 12;
            } else if (isSummer) {
                baseTemp = isNorthern ? 30 + Math.random() * 12 : 28 + Math.random() * 10;
                condition = Math.random() > 0.8 ? 'Partly Cloudy' : 'Sunny';
                humidity = isCoastal ? 40 + Math.random() * 40 : 20 + Math.random() * 30;
                windSpeed = isCoastal ? 10 + Math.random() * 20 : 5 + Math.random() * 15;
                rainChance = isCoastal ? Math.random() * 20 : Math.random() * 10;
                visibility = 6 + Math.random() * 14;
            } else if (isMonsoon) {
                baseTemp = isNorthern ? 22 + Math.random() * 8 : 24 + Math.random() * 6;
                const rainRoll = Math.random();
                condition = rainRoll > 0.6 ? 'Heavy Rain' : (rainRoll > 0.3 ? 'Rainy' : 'Light Rain');
                humidity = 70 + Math.random() * 25;
                windSpeed = isCoastal ? 15 + Math.random() * 25 : 10 + Math.random() * 20;
                rainChance = 50 + Math.random() * 50; // 50-100% during monsoon
                visibility = 1 + Math.random() * 8;
            } else { // Spring/Autumn
                baseTemp = isNorthern ? 15 + Math.random() * 12 : 18 + Math.random() * 10;
                condition = ['Sunny', 'Partly Cloudy', 'Cloudy'][Math.floor(Math.random() * 3)];
                humidity = isCoastal ? 50 + Math.random() * 40 : 30 + Math.random() * 40;
                windSpeed = isCoastal ? 8 + Math.random() * 15 : 5 + Math.random() * 15;
                rainChance = isCoastal ? Math.random() * 40 : Math.random() * 30;
                visibility = 5 + Math.random() * 15;
            }
            
            // Time of day adjustments
            const timeAdjustment = Math.sin((hour - 6) * Math.PI / 12) * 5; // -5 to +5°C based on time
            const currentTemp = Math.round(baseTemp + timeAdjustment);
            const feelsLike = Math.round(currentTemp - (windSpeed > 15 ? 2 : 0) + (humidity > 70 ? 2 : 0));
            
            // Update location in UI - use the determined location
            const locationElements = document.querySelectorAll('.weather-location, .header-weather .location');
            locationElements.forEach(el => {
                if (el) el.textContent = userLocation;
            });
            
            return {
                temperature: currentTemp,
                condition: condition,
                feelsLike: feelsLike,
                humidity: Math.round(humidity),
                windSpeed: Math.round(windSpeed * 10) / 10,
                rainChance: Math.round(rainChance),
                visibility: Math.round(visibility * 10) / 10,
                location: userLocation,
                timestamp: now.toISOString()
            };
        } catch (error) {
            console.error('Error in getCurrentWeather:', error);
            // Return default values in case of error
            return {
                temperature: 25,
                condition: 'Sunny',
                feelsLike: 26,
                humidity: 60,
                windSpeed: 10,
                rainChance: 20,
                visibility: 10,
                location: location || 'Unknown Location',
                timestamp: new Date().toISOString()
            };
        }
    },
    
    // Get 7-day forecast (AI-generated)
    async getForecast(location, days = 7) {
        const forecast = [];
        const today = new Date();
        
        for (let i = 0; i < days; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            
            // Base weather conditions with some randomness
            const baseTemp = 22 + Math.sin(i * 0.5) * 8 + (Math.random() * 4 - 2);
            const high = Math.round(baseTemp + 5 + Math.random() * 3);
            const low = Math.round(baseTemp - 5 - Math.random() * 3);
            
            // Weather conditions with some coherence
            const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Rainy', 'Thunderstorm'];
            const conditionIndex = Math.min(
                Math.floor(Math.abs(Math.sin(i) * 2 + Math.random() * 2)),
                conditions.length - 1
            );
            
            forecast.push({
                date: date,
                day: date.toLocaleDateString('en-US', { weekday: 'short' }),
                high: high,
                low: low,
                condition: conditions[conditionIndex],
                icon: this.getWeatherIcon(conditions[conditionIndex])
            });
        }
        
        return forecast;
    },
    
    // Get hourly forecast for today (AI-generated)
    async getHourlyForecast(location) {
        const now = new Date();
        const currentHour = now.getHours();
        const hours = [];
        
        // Get current weather to base the hourly forecast on
        const current = await this.getCurrentWeather(location);
        
        for (let i = 0; i < 24; i++) {
            const hour = (currentHour + i) % 24;
            const time = `${hour.toString().padStart(2, '0')}:00`;
            
            // Temperature varies based on time of day
            const tempVariation = Math.sin((hour - 12) * Math.PI / 12) * 5;
            const temp = Math.round(current.temperature + tempVariation + (Math.random() * 4 - 2));
            
            // Weather condition can change slightly throughout the day
            let condition = current.condition;
            if (Math.random() > 0.8) {
                const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Rainy'];
                condition = conditions[Math.floor(Math.random() * conditions.length)];
            }
            
            hours.push({
                time: time,
                temperature: temp,
                condition: condition,
                icon: this.getWeatherIcon(condition, hour)
            });
        }
        
        return hours;
    },
    
    // Helper to get appropriate weather icon
    getWeatherIcon(condition, hour = 12) {
        const isDaytime = hour >= 6 && hour < 18;
        
        switch(condition.toLowerCase()) {
            case 'sunny':
                return isDaytime ? 'fa-sun' : 'fa-moon';
            case 'partly cloudy':
                return isDaytime ? 'fa-cloud-sun' : 'fa-cloud-moon';
            case 'cloudy':
                return 'fa-cloud';
            case 'light rain':
            case 'rainy':
                return 'fa-cloud-rain';
            case 'thunderstorm':
                return 'fa-bolt';
            default:
                return isDaytime ? 'fa-sun' : 'fa-moon';
        }
    }
};

// Government Schemes Data
const governmentSchemes = {
    'pmkisan': {
        title: 'PM-KISAN',
        summary: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN) is a Central Sector Scheme with 100% funding from the Government of India to provide income support to all farmer families across the country.',
        status: 'Active',
        lastDate: '31-12-2025',
        benefits: [
            'Financial benefit of ₹6,000 per year in three equal installments of ₹2,000 every four months',
            'Benefit transfer through Direct Benefit Transfer (DBT) mode',
            'No middlemen involved in the process',
            'Covers all farmer families across the country'
        ],
        eligibility: [
            'Small and marginal farmer families with cultivable landholding',
            'All farmer families in the country irrespective of the size of their land holdings',
            'Farmer families that do not fall under the exclusion criteria'
        ],
        documents: [
            'Aadhaar Card',
            'Land Records (Khatauni/Khasra)',
            'Bank Account Details',
            'Aadhaar-linked Mobile Number',
            'Ration Card (optional)'
        ],
        howToApply: [
            'Visit the official PM-KISAN portal (https://pmkisan.gov.in/)',
            'Click on "New Farmer Registration" under the "Farmers Corner"',
            'Fill in the required details including Aadhaar number, name, and mobile number',
            'Upload the necessary documents',
            'Submit the application form',
            'Note down the application reference number for future reference'
        ],
        links: [
            { text: 'Official PM-KISAN Portal', url: 'https://pmkisan.gov.in/' },
            { text: 'Check Beneficiary Status', url: 'https://pmkisan.gov.in/beneficiarystatus' },
            { text: 'Download PM-KISAN Mobile App', url: 'https://pmkisan.gov.in/mobileapp' }
        ]
    },
    'pmyojana': {
        title: 'PM Kisan Maan Dhan Yojana',
        summary: 'A pension scheme for small and marginal farmers providing a minimum fixed pension of ₹3,000 per month on attaining the age of 60 years.',
        status: 'Active',
        lastDate: '31-03-2026',
        benefits: [
            'Fixed pension of ₹3,000 per month',
            'Contribution shared equally between the beneficiary and the Central Government',
            'Spouse of the beneficiary is also eligible to get a separate pension',
            'Free life insurance coverage under PM-SYM'
        ],
        eligibility: [
            'Small and marginal farmers with cultivable landholding up to 2 hectares',
            'Age between 18 to 40 years',
            'Should not be covered under any other statutory social security scheme'
        ],
        documents: [
            'Aadhaar Card',
            'Land Records (Khasra/Khatauni)',
            'Bank Account Details',
            'Mobile Number',
            'Age Proof'
        ],
        howToApply: [
            'Visit the nearest Common Service Centre (CSC)',
            'Carry all required documents',
            'Fill the application form with the help of CSC executive',
            'Pay the first installment of the contribution',
            'Receive the PM-KMY card with unique ID',
            'Download the PM-KMY app for tracking your pension account'
        ],
        links: [
            { text: 'PM-KMY Official Website', url: 'https://maandhan.in/' },
            { text: 'PM-KMY Brochure (PDF)', url: 'https://maandhan.in/Static/PDF/PMKMY_Brochure_English.pdf' }
        ]
    }
    // Add more schemes as needed
};

// Initialize Government Schemes Modal
document.addEventListener('DOMContentLoaded', function() {
    // Update alerts location on page load
    updateAlertsLocation();
    
    // Update alerts location when alerts tab is clicked
    const alertsTab = document.querySelector('a[data-page="alerts"]');
    if (alertsTab) {
        alertsTab.addEventListener('click', updateAlertsLocation);
    }
    
    // Initialize Government Schemes Modal when the schemes section is loaded
    document.addEventListener('click', function(e) {
        // Check if the click is on the schemes tab
        if (e.target.closest('a[data-page="schemes"]')) {
            // Small delay to ensure the section is visible
            setTimeout(initializeSchemeModal, 100);
        }
        
        // Handle view details button click
        if (e.target.closest('.btn-view-details')) {
            e.preventDefault();
            const schemeCard = e.target.closest('.scheme-card');
            if (schemeCard) {
                const schemeTitle = schemeCard.querySelector('h3').textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
                openSchemeModal(schemeTitle);
            }
        }
        
        // Handle modal close button
        if (e.target.closest('.close-modal, .close-modal-btn')) {
            closeSchemeModal();
        }
    });
    
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('schemeModal');
        if (e.target === modal) {
            closeSchemeModal();
        }
    });
    // --- Basic Elements ---
    const sidebar = document.querySelector('.sidebar');
    const navItems = document.querySelectorAll('.nav-item');
    const pageContents = document.querySelectorAll('.page-content');
    const chatMessagesContainer = document.querySelector('#chat .chat-messages');
    const chatInput = document.querySelector('#chat .chat-input-area input');
    const sendButton = document.querySelector('#chat .btn-send');
    const suggestionButtons = document.querySelectorAll('#chat .suggestion-btn');
    const menuToggle = document.querySelector('.menu-toggle'); // Assume menu toggle is now part of HTML or added differently if needed. If not, uncomment below.

    /*
    // Mobile menu toggle - Create if not in HTML
    let menuToggle = document.querySelector('.menu-toggle');
    if (!menuToggle) {
        menuToggle = document.createElement('button');
        menuToggle.className = 'menu-toggle';
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        // Add styling for position, etc., or ensure CSS handles .menu-toggle class
        document.body.insertBefore(menuToggle, document.body.firstChild);
        console.log("Created menu toggle button.");
    } else {
        console.log("Found existing menu toggle button.");
    }
    */


    // --- Sidebar and Page Navigation ---
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            console.log("Menu toggle clicked");
            sidebar.classList.toggle('active')
        });
    } else {
        console.warn("Menu toggle or sidebar not found.");
    }

    if (navItems.length > 0 && pageContents.length > 0) {
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                console.log(`Nav item clicked: ${this.dataset.page || 'Logout'}`);

                if (this.classList.contains('logout')) {
                    // Add any logout logic here (e.g., clearing session storage)
                    window.location.href = 'index.html'; // Redirect to index/login page
                    return;
                }

                const targetPageId = this.getAttribute('data-page');
                if (!targetPageId) {
                    console.warn("Nav item has no data-page attribute.");
                    return; // Don't proceed if no target page
                }

                const targetPageElement = document.getElementById(targetPageId);

                // Update active nav item
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');

                // Show target page content
                pageContents.forEach(page => {
                    page.style.display = 'none'; // Hide all pages
                    page.classList.remove('active');
                });

                if (targetPageElement) {
                    targetPageElement.style.display = 'block'; // Show the target page
                    // Add 'active' class after a tiny delay for potential CSS animations
                    setTimeout(() => targetPageElement.classList.add('active'), 10);
                    console.log(`Showing page: ${targetPageId}`);
                } else {
                     console.error(`Target page element with ID "${targetPageId}" not found!`);
                }


                // Close sidebar on mobile after selection
                if (window.innerWidth <= 768 && sidebar) {
                    sidebar.classList.remove('active');
                }
            });
        });

         // Ensure the default active page (e.g., 'home') is displayed on load
         const defaultActiveNavItem = document.querySelector('.nav-item.active');
         const defaultPageId = defaultActiveNavItem ? defaultActiveNavItem.getAttribute('data-page') : 'home'; // Default to 'home' if none active
         const defaultPageElement = document.getElementById(defaultPageId);

         pageContents.forEach(page => {
            page.style.display = 'none';
            page.classList.remove('active');
         });

         if (defaultPageElement) {
             defaultPageElement.style.display = 'block';
             setTimeout(() => defaultPageElement.classList.add('active'), 10);
         } else if (pageContents.length > 0) {
            // Fallback: show the first page content element if default isn't found
            pageContents[0].style.display = 'block';
            setTimeout(() => pageContents[0].classList.add('active'), 10);
            console.warn(`Default page '${defaultPageId}' not found, showing first page instead.`);
         }


    } else {
        console.warn("Navigation items or page content sections not found.");
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (sidebar && menuToggle && window.innerWidth <= 768 &&
            sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) &&
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    });

    // Handle window resize for sidebar behavior
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && sidebar) {
            sidebar.classList.remove('active'); // Ensure sidebar isn't stuck open on larger screens
        }
    });


    // --- Chat Functionality ---

    // Function to add a message to the chat window
    function addMessageToChat(text, sender) {
        if (!chatMessagesContainer) {
            console.error("Chat messages container not found.");
            return;
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`; // e.g., 'message user-message'

        const avatarClass = sender === 'user' ? 'user-avatar' : 'assistant-avatar';
        // Use placeholder 'PS' for user, robot icon for assistant
        const avatarIcon = sender === 'user' ? 'PS' : '<i class="fas fa-robot"></i>';

        // Format timestamp (e.g., 02:15 PM)
        const timestamp = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        // Sanitize text before inserting to prevent XSS (simple example)
        const sanitizedText = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");

        messageDiv.innerHTML = `
            <div class="message-avatar ${avatarClass}">${avatarIcon}</div>
            <div class="message-content">
                <div class="message-bubble">
                    <p>${sanitizedText}</p>
                </div>
                <div class="message-actions">
                    ${sender === 'assistant' ? '<button class="btn-listen" disabled title="Listen feature not implemented"><i class="fas fa-volume-up"></i> Listen</button>' : ''}
                    <span class="timestamp">${timestamp}</span>
                </div>
            </div>
        `;
        chatMessagesContainer.appendChild(messageDiv);

        // Scroll to the bottom smoothly
        chatMessagesContainer.scrollTo({
            top: chatMessagesContainer.scrollHeight,
            behavior: 'smooth'
        });
    }

    // Function to show a "typing..." indicator
    function showTypingIndicator() {
         if (!chatMessagesContainer) return;
        // Prevent multiple indicators
        if (chatMessagesContainer.querySelector('.typing-indicator')) return;

        const indicatorDiv = document.createElement('div');
        indicatorDiv.className = 'message assistant-message typing-indicator'; // Add class for easy removal
        indicatorDiv.innerHTML = `
            <div class="message-avatar assistant-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-content">
                <div class="message-bubble">
                    <p><i>Krishi AI is thinking...</i></p>
                </div>
            </div>
        `;
        chatMessagesContainer.appendChild(indicatorDiv);
        chatMessagesContainer.scrollTo({ top: chatMessagesContainer.scrollHeight, behavior: 'smooth' });
    }

    // Function to remove the "typing..." indicator
    function removeTypingIndicator() {
         if (!chatMessagesContainer) return;
        const indicator = chatMessagesContainer.querySelector('.typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    // Function to send a message to the AI backend
    async function sendMessageToAI(messageText) {
        if (!messageText) return; // Don't send empty messages

        addMessageToChat(messageText, 'user'); // Display user's message
        showTypingIndicator(); // Show thinking indicator
        if (chatInput) chatInput.value = ''; // Clear input field
        if (sendButton) sendButton.disabled = true; // Disable send button while waiting

        // Check if server is running
        const isServerRunning = await checkServerStatus();
        if (!isServerRunning) {
            removeTypingIndicator();
            addMessageToChat('The server is not running. Please start the server and try again.', 'assistant');
            if (sendButton) sendButton.disabled = false;
            if (chatInput) chatInput.focus();
            return;
        }

        try {
            console.log('Sending message to server...');
            const response = await fetch('http://localhost:3000/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ message: messageText }),
                credentials: 'same-origin' // Include cookies if needed
            });

            console.log('Received response:', response.status, response.statusText);
            removeTypingIndicator();

            if (!response.ok) {
                let errorMessage = `Server error (${response.status}): `;
                try {
                    const errorData = await response.json();
                    console.error('Error details:', errorData);
                    errorMessage += errorData.error || response.statusText;
                } catch (e) {
                    errorMessage += response.statusText;
                }
                addMessageToChat(errorMessage, 'assistant');
                return;
            }

            try {
                const data = await response.json();
                console.log('Response data:', data);
                if (data.reply) {
                    addMessageToChat(data.reply, 'assistant');
                } else {
                    addMessageToChat('Received an empty response from the server.', 'assistant');
                }
            } catch (e) {
                console.error('Error parsing JSON response:', e);
                addMessageToChat('Error processing the server response.', 'assistant');
            }

        } catch (error) {
            console.error('Network error:', error);
            removeTypingIndicator();
            addMessageToChat('Network error: ' + (error.message || 'Failed to connect to the server. Please try again later.'), 'assistant');
        } finally {
            if (sendButton) sendButton.disabled = false;
            if (chatInput) chatInput.focus();
        }
    }

    // Function to check if server is running
    async function checkServerStatus() {
        try {
            const response = await fetch('http://localhost:3000', { method: 'HEAD' });
            return response.ok;
        } catch (error) {
            console.log('Server check failed:', error.message);
            return false;
        }
    }

    // --- Event Listeners for Chat ---

    // Send button click
    if (sendButton && chatInput) {
        sendButton.addEventListener('click', () => {
            sendMessageToAI(chatInput.value.trim());
        });
    } else {
         console.warn("Chat send button or input field not found.");
    }


    // Enter key press in input field
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            // Check if Enter key was pressed and the input is not empty
            if (e.key === 'Enter' && chatInput.value.trim()) {
                e.preventDefault(); // Prevent default form submission/newline
                sendMessageToAI(chatInput.value.trim());
            }
        });
    } else {
         console.warn("Chat input field not found.");
    }


    // Suggestion buttons click
    if (suggestionButtons.length > 0) {
        suggestionButtons.forEach(button => {
            button.addEventListener('click', () => {
                const question = button.textContent;
                // Optional: You might want to put the question in the input field first
                // if (chatInput) chatInput.value = question;
                sendMessageToAI(question);
            });
        });
    } else {
         console.warn("Suggestion buttons not found.");
    }


    // --- Other Dashboard Initializations (Keep your existing ones) ---

    // Initialize weather when weather tab is clicked
    document.addEventListener('click', function(e) {
        if (e.target.closest('a[data-page="weather"]')) {
            // Small delay to ensure the section is visible
            setTimeout(initializeWeather, 100);
        }
    });

    // Function to initialize weather data
    async function initializeWeather() {
        try {
            const location = 'Mhow, Indore'; // Default location, can be changed to use user's location
            
            // Show loading state
            const weatherSection = document.getElementById('weather');
            const loadingIndicator = document.createElement('div');
            loadingIndicator.className = 'loading-indicator';
            loadingIndicator.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading weather data...';
            weatherSection.appendChild(loadingIndicator);
            
            // Get all weather data in parallel
            const [current, forecast, hourly] = await Promise.all([
                weatherService.getCurrentWeather(location),
                weatherService.getForecast(location),
                weatherService.getHourlyForecast(location)
            ]);
            
            // Update the UI with the weather data
            updateCurrentWeather(current);
            updateForecast(forecast);
            updateHourlyForecast(hourly);
            
            // Remove loading indicator
            weatherSection.removeChild(loadingIndicator);
            
            // Set up refresh button
            const refreshBtn = weatherSection.querySelector('.btn-refresh');
            if (refreshBtn) {
                refreshBtn.onclick = () => initializeWeather();
            }
            
        } catch (error) {
            console.error('Error initializing weather:', error);
            // Show error message
            const weatherSection = document.getElementById('weather');
            const errorMsg = document.createElement('div');
            errorMsg.className = 'error-message';
            errorMsg.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed to load weather data. Please try again.';
            weatherSection.appendChild(errorMsg);
        }
    }
    
    // Function to update current weather UI
    function updateCurrentWeather(data) {
        if (!data) return;
        
        const iconMap = {
            'Sunny': 'fa-sun',
            'Partly Cloudy': 'fa-cloud-sun',
            'Cloudy': 'fa-cloud',
            'Light Rain': 'fa-cloud-rain',
            'Rainy': 'fa-cloud-showers-heavy',
            'Thunderstorm': 'fa-bolt'
        };
        
        const icon = iconMap[data.condition] || 'fa-cloud-sun';
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateString = now.toLocaleDateString('en-US', options);
        
        // Update current weather card
        const currentWeatherHTML = `
            <div class="current-main">
                <i class="fas ${icon}"></i>
                <div class="temp">${data.temperature}°</div>
                <div class="condition">${data.condition}</div>
                <div class="feels-like">Feels like ${data.feelsLike}°C</div>
                <div class="date-time">${dateString}</div>
            </div>
            <div class="current-details">
                <div class="detail-item">
                    <i class="fas fa-tint"></i>
                    <div>Humidity</div>
                    <div>${data.humidity}%</div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-wind"></i>
                    <div>Wind</div>
                    <div>${data.windSpeed} km/h</div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-cloud-rain"></i>
                    <div>Rain</div>
                    <div>${data.rainChance}%</div>
                </div>
                <div class="detail-item">
                    <i class="fas fa-eye"></i>
                    <div>Visibility</div>
                    <div>${data.visibility} km</div>
                </div>
            </div>
        `;
        
        const currentWeatherCard = document.querySelector('.weather-current-card');
        if (currentWeatherCard) {
            currentWeatherCard.innerHTML = currentWeatherHTML;
        }
    }
    
    // Function to update 7-day forecast
    function updateForecast(forecast) {
        if (!forecast || !forecast.length) return;
        
        const forecastContainer = document.querySelector('.seven-day-grid');
        if (!forecastContainer) return;
        
        // Clear existing forecast
        forecastContainer.innerHTML = '';
        
        // Add forecast days
        forecast.forEach((day, index) => {
            const dayCard = document.createElement('div');
            dayCard.className = `day-card${index === 0 ? ' active' : ''}`;
            dayCard.innerHTML = `
                <div class="day-name">${day.day}</div>
                <i class="fas ${day.icon}"></i>
                <div class="day-temps">
                    <span class="high">${day.high}°</span>
                    <span class="low">${day.low}°</span>
                </div>
            `;
            forecastContainer.appendChild(dayCard);
            
            // Update today's summary
            if (index === 0) {
                const todaySummary = document.querySelector('.today-summary');
                if (todaySummary) {
                    todaySummary.innerHTML = `
                        <div class="summary-item">
                            <label>${new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</label>
                            <p>Condition</p>
                            <span>${day.condition}</span>
                        </div>
                        <div class="summary-item">
                            <label></label>
                            <p>High/Low</p>
                            <span>${day.high}° / ${day.low}°</span>
                        </div>
                    `;
                }
            }
        });
    }
    
    // Function to update hourly forecast
    function updateHourlyForecast(hourly) {
        if (!hourly || !hourly.length) return;
        
        const hourlyContainer = document.querySelector('.hourly-grid');
        if (!hourlyContainer) return;
        
        // Clear existing hourly forecast
        hourlyContainer.innerHTML = '';
        
        // Add hourly forecast (next 12 hours)
        for (let i = 0; i < Math.min(12, hourly.length); i++) {
            const hour = hourly[i];
            const hourCard = document.createElement('div');
            hourCard.className = 'hour-card';
            hourCard.innerHTML = `
                <div class="time">${hour.time}</div>
                <i class="fas ${hour.icon}"></i>
                <div class="temp">${hour.temperature}°</div>
            `;
            hourlyContainer.appendChild(hourCard);
        }
    }

    // Update current date in the welcome header
    function updateWelcomeDate() {
        const dateElement = document.querySelector('#home .welcome-header p'); // Target specifically home section
        if (dateElement) {
             const now = new Date();
             const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
             const dateString = now.toLocaleDateString('en-US', options);
             // Assuming location is static for now
             dateElement.textContent = `Mhow, Indore • ${dateString}`;
        }
    }
    updateWelcomeDate(); // Initial call
    // No need to update date every minute unless required

    // --- Crop Guides ---
    // Add click handlers for all 'Read Guide' buttons
    document.addEventListener('click', async function(e) {
        if (e.target.closest('.btn-read-guide')) {
            e.preventDefault();
            const card = e.target.closest('.crop-guide-card');
            if (!card) return;
            
            const cropName = card.querySelector('h3').textContent.trim();
            await showCropGuide(cropName);
        }
    });

    // Function to show crop guide in a modal
    async function showCropGuide(cropName) {
        // Show loading state
        const modal = document.getElementById('cropGuideModal') || createCropGuideModal();
        const modalContent = modal.querySelector('.modal-content');
        modalContent.innerHTML = `
            <div class="modal-header">
                <h3>Loading ${cropName} Guide...</h3>
                <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Generating detailed guide for ${cropName}...</p>
                </div>
            </div>
        `;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';

        try {
            // Get AI-generated guide
            const guide = await getCropGuide(cropName);
            
            // Format the response into HTML
            modalContent.innerHTML = `
                <div class="modal-header">
                    <h3>${cropName} Growing Guide</h3>
                    <span class="close-modal">&times;</span>
                </div>
                <div class="modal-body">
                    ${formatGuideToHTML(guide)}
                </div>
                <div class="modal-footer">
                    <button class="btn btn-print" onclick="window.print()"><i class="fas fa-print"></i> Print Guide</button>
                    <button class="btn btn-close" onclick="document.getElementById('cropGuideModal').style.display='none'">Close</button>
                </div>
            `;
        } catch (error) {
            console.error('Error loading crop guide:', error);
            modalContent.innerHTML = `
                <div class="modal-header">
                    <h3>Error</h3>
                    <span class="close-modal">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="error-message">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>Sorry, we couldn't load the guide for ${cropName}. Please try again later.</p>
                        <button class="btn btn-retry" onclick="showCropGuide('${cropName}')">
                            <i class="fas fa-sync-alt"></i> Retry
                        </button>
                    </div>
                </div>
            `;
        }

        // Add close button handler
        const closeBtn = modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.onclick = function() {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            };
        }

        // Close when clicking outside the modal
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        };
    }

    // Function to create the modal if it doesn't exist
    function createCropGuideModal() {
        const modal = document.createElement('div');
        modal.id = 'cropGuideModal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <!-- Content will be dynamically inserted here -->
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add CSS for the modal
        const style = document.createElement('style');
        style.textContent = `
            .modal {
                display: none;
                position: fixed;
                z-index: 1000;
                left: 0;
                top: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0,0,0,0.7);
                overflow-y: auto;
            }
            .modal-content {
                background-color: #fefefe;
                margin: 5% auto;
                padding: 20px;
                border: 1px solid #888;
                width: 80%;
                max-width: 900px;
                border-radius: 8px;
                position: relative;
                animation: modalopen 0.3s;
            }
            @keyframes modalopen {
                from {opacity: 0; transform: translateY(-50px);}
                to {opacity: 1; transform: translateY(0);}
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                border-bottom: 1px solid #eee;
                padding-bottom: 10px;
                margin-bottom: 20px;
            }
            .modal-header h3 {
                margin: 0;
                color: #2c3e50;
            }
            .close-modal {
                color: #aaa;
                font-size: 28px;
                font-weight: bold;
                cursor: pointer;
            }
            .close-modal:hover {
                color: #333;
            }
            .modal-body {
                line-height: 1.6;
            }
            .loading-spinner {
                text-align: center;
                padding: 40px;
            }
            .loading-spinner i {
                font-size: 36px;
                margin-bottom: 15px;
                color: #27ae60;
            }
            .error-message {
                text-align: center;
                padding: 30px;
                color: #e74c3c;
            }
            .error-message i {
                font-size: 48px;
                margin-bottom: 15px;
            }
            .btn-print, .btn-close, .btn-retry {
                padding: 8px 16px;
                margin: 5px;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                transition: background-color 0.3s;
            }
            .btn-print {
                background-color: #3498db;
                color: white;
            }
            .btn-close {
                background-color: #95a5a6;
                color: white;
            }
            .btn-retry {
                background-color: #e74c3c;
                color: white;
                margin-top: 15px;
            }
            .btn-print:hover, .btn-close:hover, .btn-retry:hover {
                opacity: 0.9;
            }
            .guide-section {
                margin-bottom: 25px;
            }
            .guide-section h4 {
                color: #27ae60;
                margin-bottom: 10px;
                border-bottom: 1px solid #eee;
                padding-bottom: 5px;
            }
            .guide-section ul, .guide-section ol {
                padding-left: 20px;
            }
            .guide-section li {
                margin-bottom: 8px;
            }
            @media print {
                .modal, .modal * {
                    visibility: visible;
                }
                .modal {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: auto;
                    background: white;
                }
                .modal-header, .modal-footer {
                    display: none;
                }
                .modal-content {
                    margin: 0;
                    padding: 0;
                    border: none;
                    box-shadow: none;
                }
            }
        `;
        document.head.appendChild(style);
        
        return modal;
    }

    // Function to get AI-generated crop guide
    async function getCropGuide(cropName) {
        const prompt = `Create a comprehensive growing guide for ${cropName} with the following sections:
        
1. **Overview** - Brief introduction about the crop
2. **Climate & Soil Requirements** - Ideal conditions for growth
3. **Land Preparation** - How to prepare the field
4. **Sowing/Planting** - When and how to plant
5. **Irrigation** - Water requirements and schedule
6. **Fertilizer Management** - Recommended fertilizers and schedule
7. **Weed Control** - Methods to control weeds
8. **Pest & Disease Management** - Common pests/diseases and organic/chemical controls
9. **Harvesting** - When and how to harvest
10. **Post-Harvest Management** - Storage and processing tips
11. **Expected Yield** - Average yield per hectare

Provide specific, actionable advice suitable for small-scale farmers in India. Include local names for pests/diseases if possible.`;

        try {
            const response = await getAIResponse(prompt);
            return response;
        } catch (error) {
            console.error('Error getting crop guide:', error);
            throw error;
        }
    }

    // Function to format AI response into HTML
    function formatGuideToHTML(guideText) {
        // Split into sections based on numbered headings
        const sections = guideText.split(/\d+\.\s+\*\*/);
        let html = '';
        
        // Skip the first empty element if exists
        if (sections[0].trim() === '') sections.shift();
        
        sections.forEach((section, index) => {
            if (!section.trim()) return;
            
            // Extract section title (first line)
            const lines = section.split('\n');
            let title = lines[0].replace(/\*\*/g, '').trim();
            let content = lines.slice(1).join('\n').trim();
            
            // Convert markdown-like formatting to HTML
            content = content
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/\n\s*\* /g, '\n• ')
                .replace(/\n\s*\d+\. /g, '\n1. ')
                .replace(/\n\s*\- /g, '\n• ')
                .replace(/\n\s*\*\*/g, '\n**');
            
            // Convert remaining markdown lists to HTML
            content = content.replace(/^(•|\d+\.)\s+(.*)$/gm, (match, bullet, text) => {
                return `<li>${text}</li>`;
            });
            
            // Wrap content in appropriate list tags if it contains list items
            if (content.includes('<li>')) {
                // Check if it's an ordered list (starts with numbers)
                if (content.match(/^<li>\d+\./)) {
                    content = content.replace(/<li>(\d+)\./g, '<li>');
                    content = `<ol>${content}</ol>`;
                } else {
                    content = `<ul>${content}</ul>`;
                }
            }
            
            // Replace double newlines with paragraphs
            content = content.split('\n\n').map(para => {
                if (para.trim() === '') return '';
                if (para.startsWith('<ul>') || para.startsWith('<ol>') || para.startsWith('<li>')) {
                    return para;
                }
                return `<p>${para}</p>`;
            }).join('');
            
            html += `
                <div class="guide-section">
                    <h4>${title}</h4>
                    <div class="section-content">${content}</div>
                </div>
            `;
        });
        
        return html || '<p>No guide content available.</p>';
    }

    // --- Fertilizer Calculator ---
    const fertilizerForm = document.getElementById('fertilizer-form');
    const calculatorResults = document.getElementById('calculator-results');
    const placeholderContent = document.querySelector('.calculator-result-card .placeholder-content');
    const resultN = document.getElementById('result-n');
    const resultP = document.getElementById('result-p');
    const resultK = document.getElementById('result-k');

    if (fertilizerForm) {
        fertilizerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form values
            const crop = document.getElementById('calc-crop').value;
            const area = document.getElementById('calc-area').value;
            const soil = document.getElementById('calc-soil').value;
            const stage = document.getElementById('calc-stage').value;

            // Basic validation
            if (!crop || !area || !soil || !stage) {
                alert('Please fill in all fields');
                return;
            }

            // Show processing state
            if (placeholderContent) placeholderContent.style.display = 'none';
            if (calculatorResults) calculatorResults.style.display = 'none';
            // Show loading state
            const loadingHTML = `
                <div class="processing-state" style="text-align: center; padding: 20px;">
                    <i class="fas fa-spinner fa-spin" style="font-size: 24px; color: #4CAF50; margin-bottom: 10px;"></i>
                    <p>Calculating recommendations...</p>
                </div>`;
            document.querySelector('.calculator-result-card').insertAdjacentHTML('beforeend', loadingHTML);

            try {
                // Create a detailed prompt for the AI
                const prompt = `You are Krishi AI Advisor for Indian farmers. Calculate the recommended N (Nitrogen), P (Phosphorus), and K (Potassium) fertilizer dosage in total kilograms (kg) required for a ${crop} crop on ${area} acres of ${soil} soil during the ${stage} growth stage.

Please provide the result ONLY in the following format:
N: [value] kg
P: [value] kg
K: [value] kg
Recommendations: [Provide 1-2 brief, actionable recommendations or important considerations related to fertilizer application for this specific crop, stage, and soil type, e.g., split application advice, micronutrient needs, organic matter suggestions, irrigation timing.]

Important notes:
- Be specific to Indian agricultural conditions and practices
- Consider the soil type (${soil}) in your recommendations
- Account for the growth stage (${stage}) in your calculations
- Include any specific considerations for ${crop}
- Keep recommendations practical and actionable for small-scale farmers`;

                // Get AI response
                const response = await getAIResponse(prompt);
                
                // Remove loading state
                const processingElement = document.querySelector('.processing-state');
                if (processingElement) processingElement.remove();
                
                // Parse the response to extract values and recommendations
                const nMatch = response.match(/N:\s*([\d.]+)\s*kg/i);
                const pMatch = response.match(/P:\s*([\d.]+)\s*kg/i);
                const kMatch = response.match(/K:\s*([\d.]+)\s*kg/i);
                
                // Extract recommendations - more flexible matching
                let recommendationsText = '';
                const recommendationsMatch = response.match(/Recommendations:([\s\S]*?)(?=\n\w+:|$)/i);
                
                if (recommendationsMatch) {
                    recommendationsText = recommendationsMatch[1]
                        .split('\n')
                        .filter(line => line.trim().length > 0)
                        .map(line => line.trim().replace(/^[-•*]\s*/, ''))
                        .map(line => `<div class="recommendation-item"><i class="fas fa-check-circle"></i> ${line}</div>`)
                        .join('');
                } else {
                    // Fallback if no recommendations found
                    recommendationsText = `
                        <div class="recommendation-item">
                            <i class="fas fa-info-circle"></i> For precise application, consider soil testing and consult with local agricultural experts.
                        </div>`;
                }
                
                // Update the UI with the parsed values
                if (resultN) resultN.textContent = nMatch ? `${nMatch[1]} kg` : '--';
                if (resultP) resultP.textContent = pMatch ? `${pMatch[1]} kg` : '--';
                if (resultK) resultK.textContent = kMatch ? `${kMatch[1]} kg` : '--';
                
                // Update recommendations section if it exists
                const recommendationsContainer = document.querySelector('.recommendations-container');
                if (!recommendationsContainer && calculatorResults) {
                    // Create recommendations container if it doesn't exist
                    const recContainer = document.createElement('div');
                    recContainer.className = 'recommendations-container';
                    recContainer.innerHTML = `
                        <h4><i class="fas fa-lightbulb"></i> Recommendations</h4>
                        <div class="recommendations-list">${recommendationsText}</div>
                    `;
                    calculatorResults.appendChild(recContainer);
                } else if (recommendationsContainer) {
                    // Update existing recommendations
                    const recList = recommendationsContainer.querySelector('.recommendations-list');
                    if (recList) recList.innerHTML = recommendationsText;
                }
                
                // Show the results
                if (calculatorResults) calculatorResults.style.display = 'block';
                
            } catch (error) {
                console.error('Error in fertilizer calculation:', error);
                const processingElement = document.querySelector('.processing-state');
                if (processingElement) processingElement.remove();
                if (placeholderContent) placeholderContent.style.display = 'flex';
                alert('Error getting fertilizer recommendations. Please try again.');
            }
        });

        // Handle form reset
        const resetButton = fertilizerForm.querySelector('button[type="reset"]');
        if (resetButton) {
            resetButton.addEventListener('click', function() {
                // Reset the results display
                const processingElement = document.querySelector('.processing-state');
                if (processingElement) processingElement.remove();
                if (calculatorResults) calculatorResults.style.display = 'none';
                if (placeholderContent) placeholderContent.style.display = 'flex';
            });
        }
    }

    console.log("Dashboard JS loaded and initialized.");

    // --- Voice Consultation Functionality ---
    const micButton = document.getElementById('micButton');
    const micStatus = document.getElementById('micStatus');
    const conversationArea = document.getElementById('conversationArea');
    const conversationPlaceholder = document.getElementById('conversationPlaceholder');
    const voiceQuickQuestions = document.querySelectorAll('.voice-quick-question');
    
    // Check for browser support
    const isSpeechRecognitionSupported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
    const isSpeechSynthesisSupported = 'speechSynthesis' in window;
    
    let recognition;
    let isListening = false;
    let synthesis = window.speechSynthesis;
    
    // Initialize speech recognition if supported
    if (isSpeechRecognitionSupported && micButton && micStatus) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-IN'; // Indian English
        
        recognition.onstart = function() {
            console.log('Voice recognition started');
            isListening = true;
            micButton.classList.add('listening');
            micStatus.textContent = 'Listening...';
        };
        
        recognition.onresult = async function(event) {
            const transcript = event.results[0][0].transcript;
            console.log('User said:', transcript);
            
            // Add user's message to conversation
            addMessageToVoiceConversation(transcript, 'user');
            
            try {
                // Get AI response
                const aiResponse = await getAIResponse(transcript);
                
                // Add AI response to conversation
                addMessageToVoiceConversation(aiResponse, 'assistant');
                
                // Speak the response with a female voice
                speakWithFemaleVoice(aiResponse);
            } catch (error) {
                console.error('Error getting AI response:', error);
                const errorMessage = 'Sorry, I encountered an error. Please try again.';
                addMessageToVoiceConversation(errorMessage, 'assistant');
                speakWithFemaleVoice(errorMessage);
            }
        };
        
        recognition.onerror = function(event) {
            console.error('Speech recognition error', event.error);
            micStatus.textContent = 'Error: ' + event.error;
            isListening = false;
            micButton.classList.remove('listening');
        };
        
        recognition.onend = function() {
            console.log('Voice recognition ended');
            isListening = false;
            micButton.classList.remove('listening');
            micStatus.textContent = 'Ready to listen';
        };
        
        // Toggle listening on mic button click
        micButton.addEventListener('click', toggleListening);
        
        // Add quick question handlers
        voiceQuickQuestions.forEach(button => {
            button.addEventListener('click', async function() {
                const question = this.textContent;
                
                // Add question to conversation
                addMessageToVoiceConversation(question, 'user');
                
                try {
                    // Stop any current listening
                    if (isListening) {
                        recognition.stop();
                    }
                    
                    // Get AI response
                    const aiResponse = await getAIResponse(question);
                    
                    // Add AI response to conversation
                    addMessageToVoiceConversation(aiResponse, 'assistant');
                    
                    // Speak the response with a female voice
                    speakWithFemaleVoice(aiResponse);
                } catch (error) {
                    console.error('Error getting AI response:', error);
                    const errorMessage = 'Sorry, I encountered an error. Please try again.';
                    addMessageToVoiceConversation(errorMessage, 'assistant');
                    speakWithFemaleVoice(errorMessage);
                }
            });
        });
    } else if (micStatus) {
        // Browser doesn't support speech recognition
        if (micButton) micButton.disabled = true;
        micStatus.textContent = 'Voice recognition not supported in this browser';
        console.warn('Speech recognition not supported in this browser');
    }
    
    // Function to toggle listening state
    function toggleListening() {
        if (isListening) {
            recognition.stop();
        } else {
            // Cancel any ongoing speech
            synthesis.cancel();
            
            try {
                recognition.start();
            } catch (error) {
                console.error('Error starting speech recognition:', error);
                if (micStatus) micStatus.textContent = 'Error starting microphone';
            }
        }
    }
    
    // Function to add a message to the voice conversation
    function addMessageToVoiceConversation(text, sender) {
        if (!conversationArea) return;
        
        // Hide placeholder if it's the first message
        if (conversationPlaceholder && conversationPlaceholder.style.display !== 'none') {
            conversationPlaceholder.style.display = 'none';
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `conversation-entry ${sender}`;
        
        const senderName = sender === 'user' ? 'You' : 'Krishi AI';
        messageDiv.innerHTML = `<strong>${senderName}</strong><p>${text}</p>`;
        
        conversationArea.appendChild(messageDiv);
        
        // Scroll to bottom
        conversationArea.scrollTop = conversationArea.scrollHeight;
    }
    
    // Function to detect if text contains Hindi/Devanagari characters or Hinglish words
    function containsHindi(text) {
        // Check for Devanagari Unicode range
        if (/[\u0900-\u097F]/.test(text)) return true;
        
        // Common Hinglish words and phrases
        const hinglishWords = [
            'hai', 'hain', 'main', 'aur', 'ki', 'ka', 'ke', 'ko', 'se', 'par',
            'mein', 'ne', 'bhi', 'tha', 'thi', 'the', 'hum', 'tum', 'aap', 'kyun',
            'kya', 'kaise', 'kab', 'kahan', 'kyunki', 'lekin', 'magar', 'aur', 'ya',
            'bhi', 'sirf', 'bas', 'phir', 'fir', 'abhi', 'kabhi', 'kaam', 'salaam',
            'shukriya', 'achha', 'thik', 'sahi', 'galat', 'chalo', 'aao', 'jao',
            'aaya', 'gaya', 'liya', 'diya', 'kiya', 'hota', 'hoti', 'hote', 'rakha'
        ];
        
        // Check for common Hinglish words in the text
        const words = text.toLowerCase().split(/\s+/);
        const hindiWordCount = words.filter(word => 
            hinglishWords.includes(word.replace(/[^\w]/g, ''))
        ).length;
        
        // If more than 20% of the words are Hinglish, consider it as Hindi
        return (hindiWordCount / words.length) > 0.2;
    }

    // Function to get the best available voice for the given language
    function getBestVoice(language) {
        const voices = window.speechSynthesis.getVoices();
        
        // Voice selection priorities for different languages
        const voicePreferences = {
            'hi': [
                { lang: 'hi-IN' },        // Hindi (India)
                { lang: 'hi' },          // Hindi (any)
                { name: 'Microsoft Hemant - Hindi (India)' },
                { name: 'Google हिन्दी' }
            ],
            'en': [
                { lang: 'en-IN' },       // English (India)
                { lang: 'en-GB' },       // English (UK)
                { lang: 'en-US' },       // English (US)
                { name: 'Microsoft Heera - English (India)' },
                { name: 'Google UK English Female' },
                { name: 'Google UK English Male' },
                { name: 'Microsoft Zira - English (United States)' },
                { name: 'Microsoft David - English (United States)' },
                { name: 'Samantha' }     // Common macOS voice
            ]
        };

        const prefs = voicePreferences[language] || [];
        
        // Try to find the best matching voice based on preferences
        for (const pref of prefs) {
            const found = voices.find(voice => 
                (pref.lang && voice.lang.toLowerCase() === pref.lang.toLowerCase()) ||
                (pref.name && voice.name.includes(pref.name))
            );
            if (found) return found;
        }
        
        // Fallback: Find any voice for the language
        const langPrefix = language === 'hi' ? 'hi' : 'en';
        return voices.find(v => v.lang.toLowerCase().startsWith(langPrefix)) || voices[0];
    }

    // Function to speak text in the appropriate language
    function speakWithFemaleVoice(text) {
        if (!text || !window.speechSynthesis) {
            console.error('Speech synthesis not supported or no text provided');
            return;
        }

        // Create a new speech synthesis instance
        const utterance = new SpeechSynthesisUtterance(text);
        
        // Set voice properties
        utterance.volume = 1;
        utterance.rate = 0.9;    // Slightly slower for better clarity
        utterance.pitch = 1.0;   // Neutral pitch
        
        // Detect language and select appropriate voice
        const isHindi = containsHindi(text);
        const language = isHindi ? 'hi' : 'en';
        
        // For Hinglish text, we'll use English voice but with slightly adjusted settings
        const isHinglish = isHindi && /[a-zA-Z]/.test(text);
        
        // Get the best available voice for the detected language
        const voice = getBestVoice(language);
        
        if (voice) {
            utterance.voice = voice;
            // Adjust rate and pitch based on language for better clarity
            if (language === 'hi') {
                if (isHinglish) {
                    // For Hinglish, use slightly faster rate and neutral pitch
                    utterance.rate = 0.9;
                    utterance.pitch = 1.05;
                } else {
                    // For pure Hindi, use slower rate
                    utterance.rate = 0.85;
                    utterance.pitch = 1.0;
                }
            } else {
                // For English
                utterance.rate = 0.95;
                utterance.pitch = 1.1;
            }
            
            console.log(`Speaking in ${voice.name} (${voice.lang})`);
        } else {
            console.warn('No suitable voice found, using default');
        }
        
        // Handle any errors
        utterance.onerror = (event) => {
            console.error('SpeechSynthesis error:', event);
        };
        
        // Stop any current speech and speak the new text
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }
    
        // Function to initialize the scheme modal
function initializeSchemeModal() {
    // Map of scheme titles to their IDs
    const schemeMap = {
        'pmkisan': 'pmkisan',
        'kisancreditcard': 'pmyojana',
        'pmfby': 'pmfby',
        'pmkusum': 'pmyojana',
        'smam': 'pmyojana',
        'pmksy': 'pmyojana'
    };

    // Add click handlers to all view details buttons
    document.querySelectorAll('.btn-view-details').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            // Get the scheme title from the card
            const card = this.closest('.scheme-card');
            if (!card) return;
            
            // Get the scheme title and convert to lowercase with no spaces
            const title = card.querySelector('h3').textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
            
            // Get the scheme ID from our mapping, or use the title as fallback
            const schemeId = schemeMap[title] || title;
            
            // Open the modal with the scheme details
            openSchemeModal(schemeId);
        });
    });
}

// Function to open the scheme modal with data
function openSchemeModal(schemeId) {
    console.log('Opening modal for scheme:', schemeId);
    
    // Default scheme data in case the specific scheme is not found
    const defaultScheme = {
        title: schemeId.replace(/-/g, ' ').replace(/(^|\s)\S/g, t => t.toUpperCase()),
        summary: 'Detailed information about this scheme is not available.',
        status: 'Active',
        lastDate: '31 Dec 2025',
        benefits: ['Benefit details not available'],
        eligibility: ['Eligibility criteria not available'],
        documents: ['Document requirements not available'],
        howToApply: ['Application process not available'],
        links: []
    };
    
    // Try to get the scheme data, fall back to default if not found
    const scheme = governmentSchemes[schemeId.toLowerCase()] || defaultScheme;
    
    try {
        // Set basic info
        document.getElementById('schemeModalTitle').textContent = scheme.title || defaultScheme.title;
        document.getElementById('schemeSummary').textContent = scheme.summary || defaultScheme.summary;
        document.getElementById('schemeStatus').textContent = scheme.status || defaultScheme.status;
        document.getElementById('schemeLastDate').textContent = scheme.lastDate || defaultScheme.lastDate;

        // Set benefits
        const benefitsList = document.getElementById('schemeBenefits');
        if (scheme.benefits && Array.isArray(scheme.benefits)) {
            benefitsList.innerHTML = scheme.benefits.map(benefit => 
                `<li>${benefit}</li>`
            ).join('');
        } else {
            benefitsList.innerHTML = defaultScheme.benefits.map(benefit => 
                `<li>${benefit}</li>`
            ).join('');
        }

        // Set eligibility
        const eligibilityList = document.getElementById('schemeEligibility');
        if (scheme.eligibility && Array.isArray(scheme.eligibility)) {
            eligibilityList.innerHTML = scheme.eligibility.map(item => 
                `<li>${item}</li>`
            ).join('');
        } else {
            eligibilityList.innerHTML = defaultScheme.eligibility.map(item => 
                `<li>${item}</li>`
            ).join('');
        }

        // Set documents
        const documentsList = document.getElementById('schemeDocuments');
        if (scheme.documents && Array.isArray(scheme.documents)) {
            documentsList.innerHTML = scheme.documents.map(doc => 
                `<li>${doc}</li>`
            ).join('');
        } else {
            documentsList.innerHTML = defaultScheme.documents.map(doc => 
                `<li>${doc}</li>`
            ).join('');
        }

        // Set how to apply
        const howToApplyList = document.getElementById('schemeHowToApply');
        if (scheme.howToApply && Array.isArray(scheme.howToApply)) {
            howToApplyList.innerHTML = scheme.howToApply.map((step, index) => 
                `<li><strong>Step ${index + 1}:</strong> ${step}</li>`
            ).join('');
        } else {
            howToApplyList.innerHTML = defaultScheme.howToApply.map((step, index) => 
                `<li><strong>Step ${index + 1}:</strong> ${step}</li>`
            ).join('');
        }

        // Set important links
        const linksContainer = document.getElementById('schemeLinks');
        if (scheme.links && Array.isArray(scheme.links) && scheme.links.length > 0) {
            linksContainer.innerHTML = scheme.links.map(link => 
                `<a href="${link.url || '#'}" target="_blank" rel="noopener noreferrer" class="btn-link">
                    <i class="fas fa-external-link-alt"></i> ${link.text || 'Learn More'}
                </a><br>`
            ).join('');
        } else {
            linksContainer.innerHTML = '<p>No links available for this scheme.</p>';
        }

        // Set up apply now button
        const applyNowBtn = document.getElementById('applyNowBtn');
        if (scheme.applyLink) {
            applyNowBtn.style.display = 'inline-block';
            applyNowBtn.onclick = () => window.open(scheme.applyLink, '_blank');
        } else {
            applyNowBtn.style.display = 'none';
        }

        // Show the modal
        const modal = document.getElementById('schemeModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Ensure the modal is scrolled to the top
        modal.querySelector('.modal-body').scrollTop = 0;
        
    } catch (error) {
        console.error('Error opening scheme modal:', error);
        alert('An error occurred while loading the scheme details.');
    }
}

// Function to close the scheme modal
function closeSchemeModal() {
    try {
        const modal = document.getElementById('schemeModal');
        if (modal) {
            // Add a fade-out effect
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.3s ease';
            
            // Hide the modal after the fade-out completes
            setTimeout(() => {
                modal.style.display = 'none';
                modal.style.opacity = '1'; // Reset for next time
            }, 300);
            
            // Re-enable body scrolling
            document.body.style.overflow = 'auto';
            
            // Remove any active states
            document.querySelectorAll('.scheme-card').forEach(card => {
                card.classList.remove('active');
            });
        }
    } catch (error) {
        console.error('Error closing modal:', error);
        // Fallback in case of error
        const modal = document.getElementById('schemeModal');
        if (modal) modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Function to get profile data
    function getProfileData() {
        try {
            // Get village and district from profile section
            const profileSection = document.getElementById('profile');
            if (!profileSection) return {};
            
            const village = profileSection.querySelector('div.info-grid div:nth-child(3) p')?.textContent || 'Mhow';
            const district = profileSection.querySelector('div.info-grid div:nth-child(4) p')?.textContent || 'Indore';
            
            return { village, district };
        } catch (error) {
            console.error('Error getting profile data:', error);
            return { village: 'Mhow', district: 'Indore' }; // Default values
        }
    }
    
    // Function to update location in alerts section
    function updateAlertsLocation() {
        try {
            const { village, district } = getProfileData();
            const locationElement = document.querySelector('#alerts .page-title-header p');
            if (locationElement) {
                locationElement.textContent = `Real-time alerts for ${village}, ${district}`;
            }
        } catch (error) {
            console.error('Error updating alerts location:', error);
        }
    }

    // Function to get AI response (shared between chat and voice)
    async function getAIResponse(message) {
        try {
            const response = await fetch('http://localhost:3000/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message })
            });
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            return data.reply || 'I\'m sorry, I didn\'t understand that.';
        } catch (error) {
            console.error('Error getting AI response:', error);
            throw error;
        }
    }

}); // End DOMContentLoaded
