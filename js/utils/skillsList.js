import { skills } from "../data/skills.js";

const skillsToShow = document.querySelector('#skills-list');

const skillsDominada = skills.filter((skill) => skill.state === 'Dominada');

function showInScreenSkills (skillsDominada, skillsToShow){
  for (let n = 0; n < skillsDominada.length; n++){
    const box = document.createElement('div');
    box.classList.add('skill-card');

    const skillIcon = document.createElement('img');
    skillIcon.src = skillsDominada[n].icon;
    skillIcon.alt = `logo de ${skillsDominada[n].name}`;
    skillIcon.classList.add('skill-icon');

    const skillName = document.createElement('h3');
    skillName.textContent = skillsDominada[n].name;
    skillName.classList.add('skill-name');


    const skillLevel = document.createElement('h4');
    skillLevel.textContent = skillsDominada[n].state;
    skillLevel.classList.add('skill-level');

    const skillDescription = document.createElement('p');
    skillDescription.textContent = skillsDominada[n].description;
    skillDescription.classList.add('skill-description');
    
    const skillTagList = document.createElement('ul');
    skillTagList.classList.add('tag-list');

    for (let i = 0; i < skillsDominada[n].tags.length; i++){
      
        const skillTag = document.createElement('li');
        skillTag.textContent = skillsDominada[n].tags[i];
        skillTag.classList.add('tag')

        skillTagList.appendChild(skillTag);
    }
    box.append(skillIcon, skillName, skillLevel, skillDescription, skillTagList);

/*
    box.appendChild(skillIcon);
    box.appendChild(skillName);
    box.appendChild(skillLevel);
    box.appendChild(skillDescription);
    box.appendChild(skillTagList);
    */
    skillsToShow.appendChild(box);
  }
  
}
if (skillsToShow) {
  showInScreenSkills(skillsDominada, skillsToShow);
};