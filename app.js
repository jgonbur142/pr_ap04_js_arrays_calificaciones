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

const TIEMPO_MENSAJE_ERROR = 2000; //es preferible crear el tiempo como constante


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
const resumen = document.querySelector("#txtResumen");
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
    
  notaInput.addEventListener("keydown",(event) => {
    if (event.key === "Enter"){
      event.preventDefault //no hace falta, pero es por buenas practicas
      agregarNota();
    }
  });
  agregar.addEventListener("click",agregarNota);
  ascendente.addEventListener("click",ordenarAsc);
  descendente.addEventListener("click",ordenarDesc);
  limpiar.addEventListener("click",limpiarTodo);

  render();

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
  const numero = Number(valor);
  
  if (notaInput.value.trim()===""){
    mostrarMensaje("ERROR: Debe introducir un número válido")
    return;
  }

  if (isNaN(numero) || numero>10 || numero<0){ //isNaN no es necesario pq en el html el boton esta como type="number"
    mostrarMensaje("ERROR: La nota debe estar entre 0 y 10");
    return;
  }

  notas.push(numero);
  notaInput.value="";
  notaInput.focus();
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

  notas.sort((a,b)=>a-b);
  render();

}

/**
 * Ordena el array de notas de mayor a menor y actualiza la interfaz.
 * @returns {void}
 */
function ordenarDesc() {
  // TODO: ordenar el array de mayor a menor
  // TODO: llamar a render()

  notas.sort((a,b)=>b-a);
  render();

}

/**
 * Elimina todas las notas, reinicia la interfaz y deja el estado vacío.
 * @returns {void}
 */
function limpiarTodo() {
  // TODO: vaciar el array de notas
  // TODO: llamar a render()
  
  notas.length=0; //se puede hacer tambien -> notas=[]; (esta asignando un nuevo espacio en memoria)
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

  salidaNotas.innerHTML=""; //se suele usar mejor -> salidaNotas.textContent=""

  for (let i=0;i<notas.length;i++){
    const li = document.createElement("li");
    li.textContent = notas[i];
    salidaNotas.appendChild(li);
  }
  /* se puede usar este tipo de for (for...of), que se usa para recorrer objetos
  for  (const nota of notas){
    const li = document.createElement("li");
    li.textContent = nota;
    salidaNotas.appendChild(li);
  }
    */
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

  if (notas.length===0){
    resumen.textContent="Aún no hay notas";
    return;
  }else {
    resumen.innerHTML=`
    Total de notas: ${notas} </br>
    Media: ${calcularMedia(notas).toFixed(2)} </br> 
    Nota más alta: ${calcularMax(notas)} </br>
    Nota más baja: ${calcularMin(notas)} </br>
    Número de aprobados: ${contarAprobados(notas)} </br>
    `;
  };//toFixed(2) para fijar en 2 decimales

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
  let media=0;

  for (let i=0;i<array.length;i++){
   media+=array[i]
  }

  return media/array.length;
}

/**
 * Devuelve el valor máximo del array.
 * @param {number[]} array Array de números.
 * @returns {number} Valor máximo.
 */
function calcularMax(array) {
  // TODO: recorrer y guardar el máximo
  let mayor=array[0];

  for (let i=0;i<array.length;i++){
    if (array[i]>mayor){
      mayor=array[i];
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
  let menor=array[0];

  for (let i=0;i<array.length;i++){
    if (array[i]<menor){
      menor=array[i];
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
  let aprobado=0;

  for (let i=0;i<array.length;i++){
    if (array[i]>=5){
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
  mensajeError.textContent=texto;
  mensajeError.style.color="red";

    setTimeout(() => {
        mensajeError.textContent="";
    },TIEMPO_MENSAJE_ERROR);
}

/**
 * Borra el mensaje actual de error.
 * @returns {void}
 */
function limpiarMensaje() {
  mostrarMensaje("");
}