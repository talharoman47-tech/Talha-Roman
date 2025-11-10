 // DOM Elements
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');
        const themeToggle = document.getElementById('theme-toggle');
        const loader = document.getElementById('loader');
        const errorMessage = document.getElementById('error-message');
        const mainContent = document.getElementById('main-content');
        const locationElement = document.getElementById('location');
        const dateTimeElement = document.getElementById('date-time');
        const weatherIcon = document.getElementById('weather-icon');
        const temperatureElement = document.getElementById('temperature');
        const unitToggle = document.getElementById('unit-toggle');
        const descriptionElement = document.getElementById('description');
        const windSpeedElement = document.getElementById('wind-speed');
        const humidityElement = document.getElementById('humidity');
        const feelsLikeElement = document.getElementById('feels-like');
        const pressureElement = document.getElementById('pressure');
        const sunriseElement = document.getElementById('sunrise');
        const sunsetElement = document.getElementById('sunset');
        const forecastCards = document.getElementById('forecast-cards');
        const hourlyChart = document.getElementById('hourly-chart');
        const favoritesList = document.getElementById('favorites-list');
        const addFavoriteBtn = document.getElementById('add-favorite');

        // State variables
        let isCelsius = true;
        let currentCity = 'New York';
        let favorites = JSON.parse(localStorage.getItem('favorites')) || ['New York', 'London', 'Tokyo'];
        let chart;

        // Initialize the app
        document.addEventListener('DOMContentLoaded', () => {
            updateDateTime();
            setInterval(updateDateTime, 1000);
            loadWeatherData(currentCity);
            renderFavorites();
            setupEventListeners();
        });

        // Set up event listeners
        function setupEventListeners() {
            searchBtn.addEventListener('click', handleSearch);
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleSearch();
            });
            themeToggle.addEventListener('click', toggleTheme);
            unitToggle.addEventListener('click', toggleUnit);
            addFavoriteBtn.addEventListener('click', addToFavorites);
        }

        // Handle search functionality
        function handleSearch() {
            const city = searchInput.value.trim();
            if (city) {
                loadWeatherData(city);
                searchInput.value = '';
            }
        }

        // Toggle between light and dark mode
        function toggleTheme() {
            document.body.classList.toggle('dark-mode');
            const icon = themeToggle.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.className = 'fas fa-sun';
                updateBackground('Clear', true);
            } else {
                icon.className = 'fas fa-moon';
                updateBackground('Clear', false);
            }
        }

        // Toggle between Celsius and Fahrenheit
        function toggleUnit() {
            isCelsius = !isCelsius;
            unitToggle.textContent = isCelsius ? '°C' : '°F';
            // In a real app, we would convert all temperatures here
            // For this demo, we'll just update the current temperature display
            const currentTemp = parseInt(temperatureElement.textContent);
            temperatureElement.textContent = isCelsius ? 
                Math.round((currentTemp - 32) * 5/9) : 
                Math.round(currentTemp * 9/5 + 32);
        }

        // Update date and time
        function updateDateTime() {
            const now = new Date();
            const options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            };
            dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
        }

        // Load weather data (simulated for this demo)
        function loadWeatherData(city) {
            showLoader();
            hideError();
            
            // Simulate API call delay
            setTimeout(() => {
                // In a real app, we would fetch from an API like OpenWeatherMap
                // For this demo, we'll use mock data
                const mockData = generateMockWeatherData(city);
                
                if (mockData) {
                    displayWeatherData(mockData);
                    currentCity = city;
                    hideLoader();
                } else {
                    showError();
                    hideLoader();
                }
            }, 1500);
        }

        // Generate mock weather data for demonstration
        function generateMockWeatherData(city) {
            // In a real app, this would be an API response
            const weatherConditions = ['Clear', 'Clouds', 'Rain', 'Snow', 'Thunderstorm'];
            const randomCondition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
            
            return {
                location: `${city}, ${getCountryCode(city)}`,
                temperature: Math.floor(Math.random() * 30) + 5, // 5-35°C
                description: randomCondition,
                icon: getWeatherIcon(randomCondition),
                windSpeed: (Math.random() * 20 + 5).toFixed(1), // 5-25 km/h
                humidity: Math.floor(Math.random() * 50) + 30, // 30-80%
                feelsLike: Math.floor(Math.random() * 30) + 5, // 5-35°C
                pressure: Math.floor(Math.random() * 50) + 1000, // 1000-1050 hPa
                sunrise: '6:15 AM',
                sunset: '8:30 PM',
                forecast: generateForecastData(),
                hourly: generateHourlyData()
            };
        }

        // Get country code for mock data
        function getCountryCode(city) {
            const codes = {
                'New York': 'US',
                'London': 'UK',
                'Tokyo': 'JP',
                'Paris': 'FR',
                'Sydney': 'AU',
                'Moscow': 'RU',
                'Cairo': 'EG',
                'Mumbai': 'IN'
            };
            return codes[city] || 'US';
        }

        // Get weather icon based on condition
        function getWeatherIcon(condition) {
            const icons = {
                'Clear': 'fas fa-sun',
                'Clouds': 'fas fa-cloud',
                'Rain': 'fas fa-cloud-rain',
                'Snow': 'fas fa-snowflake',
                'Thunderstorm': 'fas fa-bolt'
            };
            return icons[condition] || 'fas fa-sun';
        }

        // Generate 5-day forecast data
        function generateForecastData() {
            const forecast = [];
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
            const conditions = ['Clear', 'Clouds', 'Rain', 'Snow'];
            
            for (let i = 0; i < 5; i++) {
                const condition = conditions[Math.floor(Math.random() * conditions.length)];
                forecast.push({
                    day: days[i],
                    icon: getWeatherIcon(condition),
                    high: Math.floor(Math.random() * 10) + 20, // 20-30°C
                    low: Math.floor(Math.random() * 10) + 10 // 10-20°C
                });
            }
            
            return forecast;
        }

        // Generate hourly forecast data
        function generateHourlyData() {
            const hourly = [];
            for (let i = 0; i < 24; i++) {
                hourly.push({
                    time: `${i}:00`,
                    temp: Math.floor(Math.random() * 10) + 15 // 15-25°C
                });
            }
            return hourly;
        }

        // Display weather data on the dashboard
        function displayWeatherData(data) {
            locationElement.textContent = data.location;
            temperatureElement.textContent = data.temperature;
            descriptionElement.textContent = data.description;
            weatherIcon.className = data.icon;
            windSpeedElement.textContent = `${data.windSpeed} km/h`;
            humidityElement.textContent = `${data.humidity}%`;
            feelsLikeElement.textContent = `${data.feelsLike}°C`;
            pressureElement.textContent = `${data.pressure} hPa`;
            sunriseElement.textContent = data.sunrise;
            sunsetElement.textContent = data.sunset;
            
            // Update background based on weather condition
            updateBackground(data.description, document.body.classList.contains('dark-mode'));
            
            // Render forecast cards
            renderForecast(data.forecast);
            
            // Render hourly chart
            renderHourlyChart(data.hourly);
        }

        // Update background based on weather condition
        function updateBackground(condition, isDarkMode) {
            const body = document.body;
            let gradient;
            
            if (isDarkMode) {
                switch(condition) {
                    case 'Clear':
                        gradient = 'linear-gradient(135deg, #0a1931, #1e3a5f)';
                        break;
                    case 'Clouds':
                        gradient = 'linear-gradient(135deg, #2c3e50, #4a6572)';
                        break;
                    case 'Rain':
                        gradient = 'linear-gradient(135deg, #1a2980, #26d0ce)';
                        break;
                    case 'Snow':
                        gradient = 'linear-gradient(135deg, #1e3c72, #2a5298)';
                        break;
                    case 'Thunderstorm':
                        gradient = 'linear-gradient(135deg, #141e30, #243b55)';
                        break;
                    default:
                        gradient = 'linear-gradient(135deg, #0a1931, #1e3a5f)';
                }
            } else {
                switch(condition) {
                    case 'Clear':
                        gradient = 'linear-gradient(135deg, #0d47a1, #42a5f5)';
                        break;
                    case 'Clouds':
                        gradient = 'linear-gradient(135deg, #546e7a, #90a4ae)';
                        break;
                    case 'Rain':
                        gradient = 'linear-gradient(135deg, #2196f3, #64b5f6)';
                        break;
                    case 'Snow':
                        gradient = 'linear-gradient(135deg, #bbdefb, #e3f2fd)';
                        break;
                    case 'Thunderstorm':
                        gradient = 'linear-gradient(135deg, #1565c0, #42a5f5)';
                        break;
                    default:
                        gradient = 'linear-gradient(135deg, #0d47a1, #42a5f5)';
                }
            }
            
            body.style.background = gradient;
        }

        // Render 5-day forecast
        function renderForecast(forecastData) {
            forecastCards.innerHTML = '';
            
            forecastData.forEach(day => {
                const card = document.createElement('div');
                card.className = 'forecast-card';
                card.innerHTML = `
                    <div class="forecast-day">${day.day}</div>
                    <div class="forecast-icon"><i class="${day.icon}"></i></div>
                    <div class="forecast-temp">${day.high}° / ${day.low}°</div>
                `;
                forecastCards.appendChild(card);
            });
        }

        // Render hourly chart
        function renderHourlyChart(hourlyData) {
            const ctx = hourlyChart.getContext('2d');
            
            // Destroy previous chart if it exists
            if (chart) {
                chart.destroy();
            }
            
            // Create new chart
            chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: hourlyData.map(h => h.time),
                    datasets: [{
                        label: 'Temperature (°C)',
                        data: hourlyData.map(h => h.temp),
                        borderColor: '#ffca28',
                        backgroundColor: 'rgba(255, 202, 40, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                color: 'rgba(255, 255, 255, 0.7)'
                            }
                        },
                        y: {
                            grid: {
                                color: 'rgba(255, 255, 255, 0.1)'
                            },
                            ticks: {
                                color: 'rgba(255, 255, 255, 0.7)'
                            }
                        }
                    }
                }
            });
        }

        // Add current city to favorites
        function addToFavorites() {
            if (!favorites.includes(currentCity)) {
                favorites.push(currentCity);
                localStorage.setItem('favorites', JSON.stringify(favorites));
                renderFavorites();
            }
        }

        // Render favorites list
        function renderFavorites() {
            favoritesList.innerHTML = '';
            
            favorites.forEach(city => {
                const favoriteItem = document.createElement('div');
                favoriteItem.className = 'favorite-item';
                favoriteItem.textContent = city;
                favoriteItem.addEventListener('click', () => {
                    loadWeatherData(city);
                });
                favoritesList.appendChild(favoriteItem);
            });
        }

        // Show loader
        function showLoader() {
            loader.style.display = 'block';
            mainContent.style.opacity = '0.5';
        }

        // Hide loader
        function hideLoader() {
            loader.style.display = 'none';
            mainContent.style.opacity = '1';
        }

        // Show error message
        function showError() {
            errorMessage.style.display = 'block';
        }

        // Hide error message
        function hideError() {
            errorMessage.style.display = 'none';
        }