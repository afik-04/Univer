document.addEventListener('DOMContentLoaded', () => {
    const tempEl = document.querySelector('.weather-temp');
    const descEl = document.querySelector('.weather-desc');
    const iconEl = document.querySelector('.weather-icon');

    // wttr.in — free weather API, no API key required
    const CITY = 'Khorog';
    const API_URL = `https://wttr.in/${CITY}?format=j1`;

    async function fetchWeather() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Weather API error');
            const data = await response.json();

            const current = data.current_condition[0];
            const temp = current.temp_C;
            const weatherCode = parseInt(current.weatherCode);
            const weatherDesc = current.lang_ru && current.lang_ru[0]
                ? current.lang_ru[0].value
                : current.weatherDesc[0].value;
            const humidity = current.humidity;
            const windSpeed = current.windspeedKmph;

            // Update temperature
            if (tempEl) tempEl.innerText = `${temp}°C`;

            // Update description with city name and condition
            if (descEl) descEl.innerText = `Хоруғ · ${weatherDesc}`;

            // Update Lucide icon based on weather code
            if (iconEl) {
                let icon = 'cloud';
                if (weatherCode === 113) {
                    icon = 'sun';
                } else if (weatherCode === 116) {
                    icon = 'cloud-sun';
                } else if (weatherCode === 119 || weatherCode === 122) {
                    icon = 'cloud';
                } else if ([176, 263, 266, 293, 296, 299, 302, 305, 308, 353, 356, 359].includes(weatherCode)) {
                    icon = 'cloud-rain';
                } else if ([179, 182, 185, 227, 230, 323, 326, 329, 332, 335, 338, 368, 371, 374, 377].includes(weatherCode)) {
                    icon = 'cloud-snow';
                } else if ([200, 386, 389, 392, 395].includes(weatherCode)) {
                    icon = 'cloud-lightning';
                } else if ([143, 248, 260].includes(weatherCode)) {
                    icon = 'cloud-fog';
                }
                iconEl.setAttribute('data-lucide', icon);
                lucide.createIcons();
            }

        } catch (error) {
            console.error('Failed to fetch weather:', error);
            // Keep default placeholder values visible
        }
    }

    fetchWeather();

    // Refresh every 30 minutes
    setInterval(fetchWeather, 30 * 60 * 1000);
});
