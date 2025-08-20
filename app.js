let numeroSecreto = 0;
let intentos = 0;
let numeroOpciones = 10;
let listaNumerosGenerados = [];

function textoEnElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor((Math.random()*numeroOpciones)+1);
    console.log(numeroGenerado);
    console.log(listaNumerosGenerados);
    if (listaNumerosGenerados.includes(numeroGenerado)) {
        if (listaNumerosGenerados.length == numeroOpciones) {
            listaNumerosGenerados.length = 0;
        }
        return generarNumeroSecreto();
        
    } else {
        listaNumerosGenerados.push(numeroGenerado);
        return numeroGenerado;
    }
    return ;
}

function intentoDeUsuario() {
   let intento = parseInt(document.getElementById('intentoIngresado').value);
   if (intento == numeroSecreto) {
    textoEnElemento('p',`Acerto al número secreto en ${intentos} ${(intentos>1)?'intentos':'intento'}`);
    document.getElementById('reiniciar').removeAttribute('disabled');
   } else {
    if (intento < numeroSecreto) {
        textoEnElemento('p','El número secreto es mayor');
    } else {
        textoEnElemento('p','El número secreto es menor');
    }
    intentos++;
    limpiarCaja();
   }
   return;
}

function limpiarCaja() {
    document.querySelector('#intentoIngresado').value = '';
}

function reiniciarJuego(){
    condicionesIniciales();
    document.getElementById('reiniciar').disabled = true;
    limpiarCaja();
}

function condicionesIniciales() {
    textoEnElemento('h1','Juego del número secreto');
    textoEnElemento('p', `Indíca el número del 1 al ${numeroOpciones}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;   
}

condicionesIniciales();