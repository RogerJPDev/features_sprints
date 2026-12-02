import { cheatsheet } from "../data/cheatsheets.js";

const cheatsheetsToShow = document.querySelector('#cheatsheet-list');

function showInScreenCheatsheets (cheatsheets, cheatsheetsToShow){
  cheatsheets.forEach(cheatsheet =>{
    const box = document.createElement('a');
    box.href = cheatsheet.link;
    box.target="_blank";
    box.rel="noopener noreferrer";
    box.classList.add('cheatsheet-card');
    
    const cheatsheetIcon = document.createElement('img');
    cheatsheetIcon.src = cheatsheet.icon;
    cheatsheetIcon.alt = `logo de ${cheatsheet.name}`;
    cheatsheetIcon.classList.add('cheatsheet-icon');

    const cheatsheetName = document.createElement('h3');
    cheatsheetName.textContent = cheatsheet.name;
    cheatsheetName.classList.add('cheatsheet-name');

    const cheatsheetDescription = document.createElement('p');
    cheatsheetDescription.textContent =`Guia rapida de referencia sobre ${cheatsheet.name}`;
    cheatsheetDescription.classList.add('cheatsheet-description');

  box.append(cheatsheetIcon, cheatsheetName, cheatsheetDescription);
  cheatsheetsToShow.appendChild(box)
  }

)}

if (cheatsheetsToShow) {
  showInScreenCheatsheets(cheatsheet, cheatsheetsToShow);
};