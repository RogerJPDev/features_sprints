import { resources } from "../data/resources.js";

const contenedorTabs = document.getElementById("recursosTabs");
const panelRecursos = document.getElementById("recursosPanel");


function pintarTabs() {
  contenedorTabs.innerHTML = resources
    .map((grupo, indice) => `
      <button
        type="button"
        class="tabRecurso"
        role="tab"
        aria-selected="false"
        data-indice="${indice}">
        ${grupo.category}
      </button>
    `)
    .join("");
}


function pintarRecursos(indice) {
  const grupo = resources[indice];

  panelRecursos.innerHTML = grupo.items
    .map((item) => `
      <a class="tarjetaRecurso" href="${item.url}" target="_blank" rel="noopener noreferrer">
        <h3 class="tarjetaRecursoTitulo">${item.title}</h3>
        <p class="tarjetaRecursoNota">${item.note}</p>
        <span class="tarjetaRecursoUrl">${new URL(item.url).hostname} ↗</span>
      </a>
    `)
    .join("");
}

function activarTab(indice) {
  const tabs = contenedorTabs.querySelectorAll(".tabRecurso");

  tabs.forEach((tab, i) => {
    const esActiva = i === indice;
    tab.classList.toggle("tabActiva", esActiva);
    tab.setAttribute("aria-selected", esActiva);
  });

  pintarRecursos(indice);
}

if (contenedorTabs && panelRecursos) {

  contenedorTabs.addEventListener("click", (evento) => {
    const tab = evento.target.closest(".tabRecurso");
    if (!tab) return;
    activarTab(Number(tab.dataset.indice));
  });

   pintarTabs();
  activarTab(0);
}