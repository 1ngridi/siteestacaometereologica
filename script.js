const searchBtn = document.getElementById('search-btn');
const cityInput = document.getElementById('city-input');

const cityName = document.getElementById('city-name');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');

async function getWeatherData(city) {
    try {
        // 1. Obter latitude e longitude da cidade
        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            alert('Cidade não encontrada!');
            return;
        }

        const location = geoData.results[0];
        const { latitude, longitude, name, country } = location;

        // 2. Obter dados meteorológicos com base nas coordenadas
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto`;
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        // 3. Atualizar a interface do usuário
        const current = weatherData.current;

        cityName.textContent = `${name}, ${country}`;
        temperature.textContent = `${Math.round(current.temperature_2m)} °C`;
        description.textContent = "Dados em tempo real";
        humidity.textContent = `${current.relative_humidity_2m}%`;
        wind.textContent = `${current.wind_speed_10m} km/h`;

    } catch (error) {
        console.error('Erro ao buscar dados:', error);
        alert('Ocorreu um erro ao consultar o tempo.');
    }
}

// Evento ao clicar no botão
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeatherData(city);
    }
});

// Evento ao pressionar a tecla Enter no input
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeatherData(city);
        }
    }
});