
function resaltarDestacados() {
    const elementos = document.querySelectorAll('.destacado');
    for (let i=0; i<elementos.length; i++){
        console.log(i);
        // elementos[i].style.backgroundColor="yellow";
        elementos[i].classList.toggle("resaltar-destacado");

    }
    
}