import { header, footer } from './templates/template.js';
import { initDarkMode } from './utils/darkMode.js';
import { initMenu } from './utils/menu.js';
import './utils/skillsList.js';
import './utils/cheatsheetsList.js';
import './utils/resourcesGenerator.js';

document.getElementById('header').outerHTML = header;
document.getElementById('footer').outerHTML = footer;

initDarkMode();
initMenu();

