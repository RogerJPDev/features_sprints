async function weather() {
    let response1, response2;
    try {
      [response1, response2] = await Promise.all([
        fetch("https://api.weatherapi.com/v1/current.json?key=387897b9848e4aeca52193335262611&q=auto:ip"),
        fetch("https://api.weatherapi.com/v1/forecast.json?key=387897b9848e4aeca52193335262611&q=auto:ip&days=3"),
      ]);

    if (!response1.ok) throw new Error (`Error http: ${response1.status}`);
    if (!response2.ok) throw new Error (`Error http: ${response2.status}`);

    return await Promise.all([response1.json(), response2.json()]);

    } catch (error) {
        return error.message;
        
    }
   
}
function paintWeather(data) {
  // data[1] (forecast.json) has everything: current, location and forecast
  const { current, location, forecast } = data[1];

  // Current weather
  const icon = document.getElementById('weather-icon');
  icon.src = `https:${current.condition.icon}`;
  icon.alt = current.condition.text;

  document.getElementById('weather-temp').textContent = `${Math.round(current.temp_c)}°`;
  document.getElementById('weather-city').textContent = location.name;
  document.getElementById('weather-condition').textContent = current.condition.text;

  // Next 3 days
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
  // Only the home page has the widget
  if (!document.getElementById('weather-widget')) return;

  const data = await weather();

  if (Array.isArray(data)) {
    paintWeather(data);
  } else {
    document.getElementById('weather-city').textContent = 'Tiempo no disponible';
    document.getElementById('weather-status').textContent = data;
  }
}