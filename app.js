"use strict";

/*
  ==========================================================
  Gestor de calificaciones - Arrays
  Archivo: app.js (A COMPLETAR)
  ==========================================================
*/

/* ==========================================================
   1) ESTADO (array principal)
   ========================================================== */

/**
 * Array principal donde se almacenan todas las notas introducidas.
 * @type {number[]}
 */
let notas = []; // TODO: este array será el que uses en toda la práctica


/* ==========================================================
   2) REFERENCIAS AL DOM
   ========================================================== */
/**
 * Referencia al input numérico donde se introduce la nota.
 * @type {HTMLInputElement}
 */
const notaInput = document.querySelector("#notaInput");
/**
 * Botón para añadir una nota.
 * @type {HTMLButtonElement}
 */
const agregar = document.querySelector("#btnAgregar");
/**
 * Botón para ordenar de menor a mayor.
 * @type {HTMLButtonElement}
 */
const ascendente = document.querySelector("#btnOrdenAsc");
/**
 * Botón para ordenar de mayor a menor.
 * @type {HTMLButtonElement}
 */
const descendente = document.querySelector("#btnOrdenDesc");
/**
 * Botón para limpiar todas las notas.
 * @type {HTMLButtonElement}
 */
const limpiar = document.querySelector("#btnLimpiar");
/**
 * Lista (ul) donde se mostrarán las notas.
 * @type {HTMLUListElement}
 */
const salidaNotas = document.querySelector("#listaNotas");
/**
 * Párrafo donde se mostrará el resumen.
 * @type {HTMLParagraphElement}
 */
const reumen = document.querySelector("#txtNotas");
/**
 * Párrafo donde se mostrarán mensajes de error.
 * @type {HTMLParagraphElement}
 */
const mensajeError = document.querySelector("#mensaje");


/* ==========================================================
   3) INICIALIZACIÓN (eventos)
   ========================================================== */

/**
 * Función principal de inicio: registra eventos y pinta el estado inicial.
 * @returns {void}
 */
function init() {
  // TODO: registrar los eventos de los botones (click)
  // TODO: registrar el evento "Enter" en el input para que sea equivalente a añadir
  // TODO: pintar el estado inicial (lista + resumen)
    
  agregar.addEventListener("keydown", () => {
    pintarLista();
    pintarResumen();
  });

  ascendente.addEventListener("click",()=>{
    pintarLista();
    pintarResumen();
  });

  descendente.addEventListener("click",()=>{
    pintarLista();
    pintarResumen();
  });

  limpiar.addEventListener("click",()=>{
    pintarLista();
    pintarResumen();
  });

};

init();


/* ==========================================================
   4) FUNCIONALIDADES PRINCIPALES
   ========================================================== */

/**
 * Lee el valor del input, lo valida y si es correcto lo añade al array.
 * Después debe actualizar la interfaz.
 * @returns {void}
 */
function agregarNota() {
  // TODO: leer el valor del input
  // TODO: convertirlo a número
  // TODO: validar que sea un número válido y esté entre 0 y 10
  // TODO: si hay error, mostrar mensaje y salir
  // TODO: si es correcto, hacer push al array "notas"
  // TODO: limpiar el input y devolver el foco al input
  // TODO: llamar a render()

  const valor = notaInput.value;
  Number(valor);
  
  if (valor>10 || valor<0){
    mostrarMensaje();
    return null;
  } else {
    notas.push(valor);
  }

  limpiarMensaje();
  render();

}

/**
 * Ordena el array de notas de menor a mayor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarAsc() {
  // TODO: ordenar el array de menor a mayor (recuerda que sort necesita comparador numérico)
  // TODO: llamar a render()

  notas.sort();
  render();

}

/**
 * Ordena el array de notas de mayor a menor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarDesc() {
  // TODO: ordenar el array de mayor a menor
  // TODO: llamar a render()

  notas.sort();
  render();

}

/**
 * Elimina todas las notas, reinicia la interfaz y deja el estado vacío.
 * @returns {void}
 */
function limpiarTodo() {
  // TODO: vaciar el array de notas
  // TODO: llamar a render()
  notas.values("");
  render();

}


/* ==========================================================
   5) PINTADO DE LA INTERFAZ (render)
   ========================================================== */

/**
 * Actualiza completamente la interfaz:
 * - lista de notas
 * - resumen
 * @returns {void}
 */
function render() {
  // TODO: llamar a pintarLista()
  // TODO: llamar a pintarResumen()

  pintarLista();
  pintarResumen();
}

/**
 * Pinta el contenido del array en la lista <ul>.
 * @returns {void}
 */
function pintarLista() {
  // TODO: vaciar listaNotas (innerHTML)
  // TODO: recorrer "notas" y crear un <li> por cada nota
  // TODO: añadir cada <li> al <ul>

  salidaNotas.innerHTML=``

  for (i=0;i<notas.length;i++){
    
  }
}

/**
 * Pinta el resumen en txtResumen:
 * - total
 * - media
 * - máximo
 * - mínimo
 * - aprobados
 * - suspensos
 * @returns {void}
 */
function pintarResumen() {
  // TODO: si no hay notas, mostrar "Aún no hay notas."
  // TODO: si hay notas, calcular todos los valores (media, max, min, etc.)
  // TODO: construir un texto resumen y asignarlo a txtResumen.textContent

  if (notas==""){
    mostrarMensaje("Aún no hay notas")
  }else{
    calcularMedia();
    calcularMax();
    calcularMin();
    contarAprobados();
  }

};


/* ==========================================================
   6) CÁLCULOS (funciones auxiliares con arrays)
   ========================================================== */

/**
 * Calcula la media de un array numérico.
 * @param {number[]} array Array de números.
 * @returns {number} Media de los valores.
 */
function calcularMedia(array) {
  // TODO: sumar todos los elementos y dividir entre array.length
  const media=0;

  for (i=0;i<notas.length;i++){
   notas[i]+=media; 
  }
  
  media=media/notas.length;

  return media;
}

/**
 * Devuelve el valor máximo del array.
 * @param {number[]} array Array de números.
 * @returns {number} Valor máximo.
 */
function calcularMax(array) {
  // TODO: recorrer y guardar el máximo
  const mayor=0;

  for (i=0;i<notas.length;i++){
    if (notas[i]>mayor){
      mayor=notas[i];
    }
  }

  return mayor;
}

/**
 * Devuelve el valor mínimo del array.
 * @param {number[]} array Array de números.
 * @returns {number} Valor mínimo.
 */
function calcularMin(array) {
  // TODO: recorrer y guardar el mínimo
  const menor=0;

  for (i=0;i<notas.length;i++){
    if (notas[i]>mayor){
      mayor=notas[i];
    }
  }

  return menor;
}

/**
 * Cuenta cuántas notas están aprobadas (>= 5).
 * @param {number[]} array Array de números.
 * @returns {number} Número de aprobados.
 */
function contarAprobados(array) {
  // TODO: recorrer y contar >= 5
  const aprobado=0;

  for (i=0;i<notas.length;i++){
    if (notas[i]>=5){
      aprobado++;
    }
  }

  return aprobado;
}


/* ==========================================================
   7) MENSAJES DE ERROR (sin alert)
   ========================================================== */

/**
 * Muestra un mensaje temporal en la web.
 * Debe desaparecer automáticamente después de unos segundos.
 * @param {string} texto Mensaje a mostrar.
 * @returns {void}
 */
function mostrarMensaje(texto) {
  // TODO: mostrar texto
  // TODO: programar que se borre después de X ms con setTimeout
  // TODO (opcional): si llega otro error antes de borrarse, evitar solapes
  texto.innerHTML = mensaje;
    texto.style.color="red";

    setTimeout(() => {
        texto.innerHTML = "";
    },2000);
}

/**
 * Borra el mensaje actual de error.
 * @returns {void}
 */
function limpiarMensaje() {
  mostrarMensaje("");
}