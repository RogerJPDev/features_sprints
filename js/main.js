import { header, footer, weatherWidget } from './templates/template.js';
import { initDarkMode } from './utils/darkMode.js';
import { initMenu } from './utils/menu.js';
import { initWeather } from './utils/weather.js';
import './utils/skillsList.js';
import './utils/cheatsheetsList.js';
import './utils/resourcesGenerator.js';

document.getElementById('header').outerHTML = header;
document.getElementById('footer').outerHTML = footer;

const weatherPlaceholder = document.getElementById('weather');
if (weatherPlaceholder) {
  weatherPlaceholder.outerHTML = weatherWidget;
}

initDarkMode();
initMenu();
initWeather();
