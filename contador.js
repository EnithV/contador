let contador = 0;
const numeroElemento = document.getElementById("numero");

function cambiarColor() {
    if (contador >= 10) {
        numeroElemento.style.color = "green";
    } else {
        numeroElemento.style.color = "white";
    }
}

function mostrarNumero(){
    numeroElemento.textContent = contador;
}

function incrementar() {
    contador = contador + 1;
    mostrarNumero();
    cambiarColor();
}

function decrementar() {
    contador = contador - 1;
    mostrarNumero();
    cambiarColor();
}

const btnIncrementar = document.getElementById("btnIncrementar");
const btnDecrementar = document.getElementById("btnDecrementar");

btnIncrementar.addEventListener("click", incrementar);
btnDecrementar.addEventListener("click", decrementar);