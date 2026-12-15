// ===========================================================
// SALA 3: LA PUERTA DEL LABORATORIO (clases y módulos)
//
// Requisitos de la sala:
//  - Clases con herencia, propiedades o métodos privados y estáticos
//  - Todas las clases en módulos y se importan después
// Requisito general:
//  - Controlar excepciones al menos una vez (try...catch)
//
// Búsqueda rápida en el código: [REQUISITO SALA 3], [REQUISITO GENERAL] y [TEMARIO]
// ===========================================================

// [REQUISITO SALA 3] Importamos las clases desde sus módulos.
// Al ser "export default" se importan sin llaves y podríamos darles otro nombre.
import Candado from "./clases/Candado.js";
import CandadoNumerico from "./clases/CandadoNumerico.js";
import CandadoPalabra from "./clases/CandadoPalabra.js";


// -----------------------------------------------------------
// CONTROL DE ACCESO
// -----------------------------------------------------------
if (sessionStorage.getItem("sala2") !== "superada") {
    window.location.href = "index.html";
}


// -----------------------------------------------------------
// DATOS
// -----------------------------------------------------------

// Array con los candados. Cada uno es un objeto de una clase hija.
const candados = [
    new CandadoNumerico(
        "Candado de hierro",
        "Si 5 máquinas tardan 5 minutos en fabricar 5 piezas, ¿cuántos minutos tardarán 100 máquinas en fabricar 100 piezas?",
        "5"
    ),
    new CandadoPalabra(
        "Candado de cobre",
        "Tengo agujas pero no pincho, y doy vueltas sin moverme del sitio. ¿Qué soy?",
        "reloj"
    ),
    new CandadoNumerico(
        "Candado de plata",
        "¿Cuántos meses del año tienen 28 días?",
        "12"
    )
];


// -----------------------------------------------------------
// ELEMENTOS DEL HTML
// -----------------------------------------------------------

const contenedorCandados = document.getElementById("candados");
const contador = document.getElementById("contador");
const victoria = document.getElementById("victoria");
const btnVolver = document.getElementById("btnVolver");
const btnReiniciar = document.getElementById("btnReiniciar");


// -----------------------------------------------------------
// FUNCIONES
// -----------------------------------------------------------

// Muestra cuántos candados se han abierto usando las propiedades ESTÁTICAS.
// Fíjate que se usan con el nombre de la clase, no con un objeto.
function actualizarContador() {
    contador.textContent = `Candados abiertos: ${Candado.abiertos} / ${Candado.total}`;
}

// Crea en el HTML una sección por cada candado
function crearCandados() {
    // Primero generamos todo el HTML...
    for (let i = 0; i < candados.length; i++) {
        const candado = candados[i];

        // [TEMARIO] instanceof (sección 9.6): comprueba de qué clase es un objeto.
        // Un CandadoNumerico es instanceof CandadoNumerico, pero TAMBIÉN
        // instanceof Candado, porque hereda de él.
        let ayuda = "";
        if (candado instanceof CandadoNumerico) {
            ayuda = "Introduce un número";
        } else if (candado instanceof CandadoPalabra) {
            ayuda = "Introduce una palabra";
        }

        contenedorCandados.innerHTML += `
            <section class="candado" id="candado-${i}">
                <h2>${candado.nombre} (${candado.tipo})</h2>
                <p>${candado.acertijo}</p>
                <input type="text" id="respuesta-${i}" placeholder="${ayuda}">
                <button id="abrir-${i}">Abrir</button>
                <p id="mensaje-${i}"></p>
            </section>`;
    }

    // ...y después asignamos los eventos (igual que en la sala 2,
    // porque "innerHTML +=" borraría los eventos añadidos antes)
    for (let i = 0; i < candados.length; i++) {
        document.getElementById(`abrir-${i}`).addEventListener("click", () => {
            intentarAbrir(i);
        });
    }
}

// Se ejecuta al pulsar "Abrir" en un candado
function intentarAbrir(i) {
    const candado = candados[i];
    const input = document.getElementById(`respuesta-${i}`);
    const mensaje = document.getElementById(`mensaje-${i}`);

    // [REQUISITO GENERAL] Control de excepciones con try...catch.
    // candado.abrir() puede lanzar un error (throw) si la respuesta no es válida.
    // Si ocurre, la ejecución salta directamente al bloque catch
    // y el juego sigue funcionando en lugar de romperse.
    try {
        const abierto = candado.abrir(input.value);

        if (abierto) {
            mensaje.textContent = "¡Candado abierto!";
            mensaje.className = "exito";
            document.getElementById(`candado-${i}`).classList.add("abierto");
            input.disabled = true;
            document.getElementById(`abrir-${i}`).disabled = true;
        } else {
            // "intentos" es un getter: se lee como una propiedad, sin paréntesis
            mensaje.textContent = `Respuesta incorrecta. Intentos: ${candado.intentos}`;
            mensaje.className = "error";
        }
    } catch (error) {
        // error.message contiene el texto que pusimos en "throw new Error(...)"
        mensaje.textContent = error.message;
        mensaje.className = "error";
    }

    actualizarContador();

    // Método ESTÁTICO: se llama desde la clase
    if (Candado.todosAbiertos()) {
        victoria.classList.remove("oculto");
    }
}


// -----------------------------------------------------------
// EVENTOS
// -----------------------------------------------------------

btnVolver.addEventListener("click", () => {
    // Partida terminada: borramos el progreso y volvemos a la portada
    sessionStorage.clear();
    window.location.href = "index.html";
});

btnReiniciar.addEventListener("click", () => {
    window.location.reload();
});

// Al cargar la página
crearCandados();
actualizarContador();