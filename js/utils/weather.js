const API_KEY = '387897b9848e4aeca52193335262611';

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocalización no disponible'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => resolve({
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      }),
      (error) => reject(new Error(error.message)),
      { timeout: 10000 }
    );
  });
}


async function getPlace(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=jsonv2&zoom=14&accept-language=es`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Error http: ${response.status}`);

  const data = await response.json();
  const address = data.address;

  const city = address.city || address.town || address.village;
  const neighbourhood = address.suburb || address.neighbourhood;

  if (!city) throw new Error('Ciudad no encontrada');

  return { city, neighbourhood };
}

async function getLocation() {
  try {
    const { lat, lon } = await getPosition();
    const { city, neighbourhood } = await getPlace(lat, lon);
    return {
      query: city,
      name: neighbourhood ? `${neighbourhood}, ${city}` : city,
    };
  } catch (error) {
   
    throw new Error('Ubicación desconocida');
  }
}


async function getWeather(query) {
  const q = encodeURIComponent(query);

  const [responseCurrent, responseForecast] = await Promise.all([
    fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${q}&lang=es`),
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${q}&days=3&lang=es`),
  ]);

  if (!responseCurrent.ok) throw new Error(`Error http: ${responseCurrent.status}`);
  if (!responseForecast.ok) throw new Error(`Error http: ${responseForecast.status}`);

  return Promise.all([responseCurrent.json(), responseForecast.json()]);
}


function paintWeather(data, placeName) {
  const [currentData, forecastData] = data;
  const { current } = currentData;
  const { forecast } = forecastData;

  const icon = document.getElementById('weather-icon');
  icon.src = `https:${current.condition.icon}`;
  icon.alt = current.condition.text;

  document.getElementById('weather-temp').textContent = `${Math.round(current.temp_c)}°`;
  document.getElementById('weather-city').textContent = placeName;
  document.getElementById('weather-condition').textContent = current.condition.text;

  const forecastList = document.getElementById('weather-forecast');

  forecast.forecastday.forEach((day) => {
    const item = document.createElement('li');
    item.classList.add('forecast-day');

    const dayName = document.createElement('span');
    dayName.classList.add('forecast-name');
    dayName.textContent = new Date(`${day.date}T12:00`).toLocaleDateString('es-ES', { weekday: 'short' });

    const dayIcon = document.createElement('img');
    dayIcon.classList.add('forecast-icon');
    dayIcon.src = `https:${day.day.condition.icon}`;
    dayIcon.alt = day.day.condition.text;

    const temps = document.createElement('span');
    temps.classList.add('forecast-temps');
    const max = document.createElement('strong');
    max.textContent = `${Math.round(day.day.maxtemp_c)}°`;
    temps.append(max, ` ${Math.round(day.day.mintemp_c)}°`);

    item.append(dayName, dayIcon, temps);
    forecastList.appendChild(item);
  });
}

export async function initWeather() {
  if (!document.getElementById('weather-widget')) return;

  try {
    const place = await getLocation();
    const data = await getWeather(place.query);
    paintWeather(data, place.name);
  } catch (error) {
    document.getElementById('weather-city').textContent = 'Tiempo no disponible';
    document.getElementById('weather-status').textContent = error.message;
  }
}

