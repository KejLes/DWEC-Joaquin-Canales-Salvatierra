// ===========================================================
// SALA 2: EL ARCHIVO (arrays, Map y Set)
//
// Requisitos de la sala:
//  - Al menos tres métodos de Arrays
//  - Un Map y un Set para almacenar pistas
//  - Operador spread al menos una vez
//  - Desestructuración al menos una vez
//  - Array.from para convertir claves o valores a un Array
//
// Búsqueda rápida en el código: [REQUISITO SALA 2]
// ===========================================================


// -----------------------------------------------------------
// CONTROL DE ACCESO
// Si no se ha superado la sala 1, volvemos a la portada.
// Evita que alguien escriba "sala2.html" en la barra de direcciones y se la salte.
// -----------------------------------------------------------
if (sessionStorage.getItem("sala1") !== "superada") {
    window.location.href = "index.html";
}


// -----------------------------------------------------------
// DATOS
// -----------------------------------------------------------

// [REQUISITO SALA 2] Map para almacenar las pistas.
// Clave: id del objeto de la sala (string)
// Valor: objeto con la información de la pista
// Ventaja frente a un objeto normal: tiene .get, .has, .size, mantiene el orden
// de inserción y se recorre directamente con for...of.
const pistas = new Map([
    ["microscopio", { nombre: "Microscopio", texto: "En la lente hay una «I» pintada con el número 2.", letra: "I", orden: 2, esReal: true }],
    ["mapa", { nombre: "Mapa", texto: "En el mapa hay una «X» con la palabra FALSO.", letra: "X", orden: 0, esReal: false }],
    ["libro", { nombre: "Libro", texto: "Entre las páginas de un libro hay una «V» con el número 1.", letra: "V", orden: 1, esReal: true }],
    ["pizarra", { nombre: "Pizarra", texto: "En la pizarra hay una «A» rodeada con el número 4.", letra: "A", orden: 4, esReal: true }],
    ["caja", { nombre: "Caja", texto: "Dentro de la caja: una «Q» y una nota que dice «pista falsa».", letra: "Q", orden: 0, esReal: false }],
    ["frasco", { nombre: "Frasco", texto: "La etiqueta del frasco tiene una «D» con el número 3.", letra: "D", orden: 3, esReal: true }]
]);

// [REQUISITO SALA 2] Set para almacenar las pistas encontradas.
// Guardamos los ids de los objetos examinados. Un Set no admite valores
// repetidos: si el jugador examina dos veces el mismo objeto no se duplica.
const pistasEncontradas = new Set();

//  -------------- Ejercicio 3 --------------
let pistasBonusArray = Array.from(pistas.values());
let pistasBonusMap = pistasBonusArray.map(pista => ({... pista, orden: pista.orden * 10 }));
console.log(pistasBonusMap);
//  -------------- Fin Ejercicio 3 --------------

//  -------------- Ejercicio 4 --------------
// let pistasTexto = new Set(Array.from)
//  -------------- Fin Ejercicio 4 --------------



// -----------------------------------------------------------
// ELEMENTOS DEL HTML
// -----------------------------------------------------------

const contenedorObjetos = document.getElementById("objetos");
const descripcion = document.getElementById("descripcion");
const contador = document.getElementById("contador");
const listaPistas = document.getElementById("listaPistas");
const inputPalabra = document.getElementById("palabra");
const btnComprobar = document.getElementById("btnComprobar");
const mensaje = document.getElementById("mensaje");
const btnReiniciar = document.getElementById("btnReiniciar");


// -----------------------------------------------------------
// FUNCIONES
// -----------------------------------------------------------

// Crea un botón por cada objeto de la sala a partir de las claves del Map
function crearBotones() {
    // [REQUISITO SALA 2] Array.from convierte las claves del Map en un Array.
    // pistas.keys() devuelve un iterable, no un array, así que no tendría
    // métodos como map o filter. Con Array.from ya es un array normal.
    const ids = Array.from(pistas.keys());

    // Primero añadimos todos los botones al HTML...
    for (const id of ids) {
        // [REQUISITO SALA 2] Desestructuración: sacamos solo la propiedad "nombre"
        const { nombre } = pistas.get(id);
        contenedorObjetos.innerHTML += `<button id="obj-${id}">${nombre}</button>`;
    }

    // ...y después les asignamos los eventos.
    // IMPORTANTE: se hace en un bucle aparte porque cada "innerHTML +=" vuelve a
    // crear todo el contenido del div, y los eventos añadidos antes se perderían.
    for (const id of ids) {
        document.getElementById(`obj-${id}`).addEventListener("click", () => {
            examinarObjeto(id);
        });
    }
}

// Se ejecuta al hacer clic en un objeto de la sala
function examinarObjeto(id) {
    const { texto } = pistas.get(id);   // Desestructuración
    descripcion.textContent = texto;

    if (pistasEncontradas.has(id)) {
        descripcion.textContent += " (Ya lo habías examinado)";
    }

    // Aunque ya estuviera, add no lo duplica porque es un Set
    pistasEncontradas.add(id);

    // Marcamos el botón como visto cambiando su clase CSS
    document.getElementById(`obj-${id}`).classList.add("visto");

    mostrarPistas();
}

// Muestra la lista de pistas encontradas
function mostrarPistas() {
    contador.textContent = `Pistas encontradas: ${pistasEncontradas.size} / ${pistas.size}`;

    // [REQUISITO SALA 2] Spread: [...pistasEncontradas] convierte el Set en un array
    // para poder usar métodos de arrays (un Set no tiene map ni join).
    // [REQUISITO SALA 2] Métodos de arrays: map y join
    listaPistas.innerHTML = [...pistasEncontradas]
        .map(id => {
            const { texto } = pistas.get(id);   // Desestructuración
            return `<li>${texto}</li>`;
        })
        .join("");
}

// Calcula la palabra secreta a partir de las pistas del Map
function calcularPalabraSecreta() {
    // [REQUISITO SALA 2] Array.from convierte los valores del Map en un Array
    // [REQUISITO SALA 2] Métodos de arrays: filter, sort, map y join
    return Array.from(pistas.values())
        .filter(pista => pista.esReal)              // 1. Quitamos las pistas falsas
        .sort((a, b) => a.orden - b.orden)          // 2. Ordenamos por el número de cada letra
        .map(pista => pista.letra)                  // 3. Nos quedamos solo con la letra
        .join("");                                  // 4. Unimos las letras en un string
    // Resultado: "VIDA"
}


// -----------------------------------------------------------
// EVENTOS
// -----------------------------------------------------------

btnComprobar.addEventListener("click", () => {
    // Quitamos espacios y pasamos a mayúsculas para que "vida" o " Vida " también valgan
    const respuesta = inputPalabra.value.trim().toUpperCase();

    if (respuesta === calcularPalabraSecreta()) {
        sessionStorage.setItem("sala2", "superada");
        window.location.href = "sala3.html";
    } else {
        mensaje.textContent = "Esa no es la palabra. Revisa las pistas.";
        mensaje.className = "error";
    }
});

btnReiniciar.addEventListener("click", () => {
    window.location.reload();
});

// Al cargar la página
crearBotones();
mostrarPistas();
