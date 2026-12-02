export function initMenu() {

const btnHamburger = document.getElementById('botonMenu')
const listaNavegacion = document.querySelector('.listaMenuNavegacion')
const navLinks = document.querySelectorAll('.link')

btnHamburger.addEventListener('click', function (){
    listaNavegacion.classList.toggle('abierto')

})

navLinks.forEach(function (link){
    link.addEventListener('click', function (){
        listaNavegacion.classList.remove('abierto')
    })
})
document.addEventListener('click', function (event){
    if (
        !listaNavegacion.contains(event.target) &&
        !btnHamburger.contains(event.target)
    ) {
        listaNavegacion.classList.remove('abierto')
    }
});
}