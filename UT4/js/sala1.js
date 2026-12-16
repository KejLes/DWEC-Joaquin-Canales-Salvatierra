// ===========================================================
// SALA 1: EL DESPACHO DEL DR. VIDAL (objetos)
//
// Requisitos de la sala:
//  - Objeto con propiedades de tipos de datos simples
//  - Al menos una propiedad con funciones (métodos)
//  - Al menos una propiedad con objetos anidados
//  - Usar métodos de clonación de objetos al menos una vez
//
// Búsqueda rápida en el código: [REQUISITO SALA 1] y [TEMARIO]
// ===========================================================


// -----------------------------------------------------------
// DATOS
// -----------------------------------------------------------

// -------------- Ejercicio 7 --------------
import CAJA_INICIAL from "./modulos/cajaInicial.js";
// -------------- Fin Ejercicio 7 --------------


// Objeto principal de la sala
const despacho = {
	// [REQUISITO SALA 1] Propiedades de tipos de datos simples (string, number, boolean)
	nombre: "Despacho del Dr. Vidal",
	
	maxIntentos: 3,
	alarmas: 0,
	puertaAbierta: false,

	// [REQUISITO SALA 1] Propiedad con un objeto anidado: una descripción por cada
	// elemento que se puede examinar. La clave es el id del botón en el HTML.
	descripciones: {
		escritorio: "Una nota pegada: «El primer dígito es el número de patas de una silla».",
		cuadro: "Detrás del cuadro alguien ha escrito a lápiz: «2º → 7».",
		agenda: "En la última página: «Tercer dígito = días de la semana menos cinco».",
		papelera: "Un papel arrugado: «El último es el número más pequeño que no es cero».",
		lampara: "La bombilla parpadea. No hay nada más."
	},

	// [REQUISITO SALA 1] Clonación con structuredClone.
	// structuredClone hace una copia PROFUNDA: también copia el objeto anidado "contenido".
	// Si escribiéramos "cajaFuerte: CAJA_INICIAL" solo copiaríamos la REFERENCIA:
	// al modificar cajaFuerte estaríamos modificando también CAJA_INICIAL,
	// y al reiniciar la caja ya no volvería a su estado original.
	cajaFuerte: structuredClone(CAJA_INICIAL),

	// [REQUISITO SALA 1] Propiedades con funciones (métodos del objeto).
	// Dentro de un método, "this" es el objeto que lo llama (despacho).

	// Devuelve la descripción del elemento examinado.
	// [TEMARIO] Operador ??: si la descripción no existe (undefined),
	// devuelve el texto de la derecha.
	examinar(elemento) {
		return this.descripciones[elemento] ?? "No ves nada interesante.";
	},

	// Comprueba el código introducido y devuelve el mensaje que se mostrará
	probarCodigo(codigo) {
		if (!this.cajaFuerte.bloqueada) {
			return "La caja fuerte ya está abierta.";
		}

		if (codigo === this.cajaFuerte.codigo) {
			this.cajaFuerte.bloqueada = false;
			return "¡Clic! La caja fuerte se abre.";
		}

		this.cajaFuerte.intentos++;

		// Demasiados intentos: salta la alarma y la caja vuelve a su estado inicial
		if (this.cajaFuerte.intentos >= this.maxIntentos) {
			this.reiniciarCaja();
			return "¡ALARMA! Demasiados intentos. La caja fuerte se ha reiniciado.";
		}

		return `Código incorrecto. Te quedan ${this.maxIntentos - this.cajaFuerte.intentos} intentos.`;
	},

	// Deja la caja como al principio volviendo a clonar la plantilla.
	// Como cada vez se crea un objeto nuevo, CAJA_INICIAL nunca se modifica.
	reiniciarCaja() {
		this.cajaFuerte = structuredClone(CAJA_INICIAL);
		this.alarmas++;
	},

	// La puerta solo se abre si la caja fuerte ya está desbloqueada
	abrirPuerta() {
		if (this.cajaFuerte.bloqueada) {
			return false;
		}
		this.puertaAbierta = true;
		return true;
	}
};


// -------------- Ejercicio 1 --------------
let despachoClon = {
	...despacho,
	descripciones: {...despacho.descripciones},
	cajaFuerte: structuredClone(despacho.cajaFuerte)
};
console.log(despachoClon.examinar("cuadro"));
console.log(despachoClon.cajaFuerte === despacho.cajaFuerte);
// -------------- Fin Ejercicio 1 --------------

// -------------- Ejercicio 2 --------------
let{nombre, intentosMaximos, alarmas, puertaAbierta} = despachoClon;
console.log(nombre, intentosMaximos, alarmas, puertaAbierta);
// -------------- Fin Ejercicio 2 --------------


// -----------------------------------------------------------
// ELEMENTOS DEL HTML
// -----------------------------------------------------------

const descripcion = document.getElementById("descripcion");
const inputCodigo = document.getElementById("codigo");
const btnProbar = document.getElementById("btnProbar");
const mensaje = document.getElementById("mensaje");
const intentos = document.getElementById("intentos");
const tarjeta = document.getElementById("tarjeta");
const textoTarjeta = document.getElementById("textoTarjeta");
const btnPuerta = document.getElementById("btnPuerta");
const btnReiniciar = document.getElementById("btnReiniciar");


// -----------------------------------------------------------
// FUNCIONES
// -----------------------------------------------------------

// Actualiza la pantalla según el estado del objeto despacho.
// Se llama al cargar la página y después de cada intento.
function actualizarPantalla() {
	intentos.textContent = `Intentos fallidos: ${despacho.cajaFuerte.intentos} / ${despacho.maxIntentos} · Alarmas: ${despacho.alarmas}`;

	if (!despacho.cajaFuerte.bloqueada) {
		// [TEMARIO] Encadenamiento opcional ?. (sección 4.6).
		// Si "contenido" no existiera (undefined), cajaFuerte.contenido.objeto daría error;
		// con ?. devuelve undefined sin romper el programa, y ?? pone un texto por defecto.
		const objeto = despacho.cajaFuerte.contenido?.objeto ?? "nada";
		const texto = despacho.cajaFuerte.contenido?.texto ?? "";

		textoTarjeta.textContent = `Dentro hay: ${objeto}. Pone: «${texto}»`;
		tarjeta.classList.remove("oculto");

		// Caja abierta: ya no se puede probar más códigos y la puerta se habilita
		inputCodigo.disabled = true;
		btnProbar.disabled = true;
		btnPuerta.disabled = false;
	}
}


// -----------------------------------------------------------
// EVENTOS
// -----------------------------------------------------------

// Ids de los botones que se pueden examinar (coinciden con las claves de "descripciones")
const elementos = ["escritorio", "cuadro", "agenda", "papelera", "lampara"];

// Un evento por cada botón: al hacer clic se muestra su descripción.
// La función flecha "recuerda" el valor de "elemento" de cada vuelta del bucle.
for (const elemento of elementos) {
	document.getElementById(elemento).addEventListener("click", () => {
		descripcion.textContent = despacho.examinar(elemento);
	});
}

btnProbar.addEventListener("click", () => {
	const codigo = inputCodigo.value.trim();
	mensaje.textContent = despacho.probarCodigo(codigo);
	inputCodigo.value = "";
	actualizarPantalla();
});

btnPuerta.addEventListener("click", () => {
	if (despacho.abrirPuerta()) {
		// Guardamos el progreso para que la sala 2 sepa que esta está superada
		sessionStorage.setItem("sala1", "superada");

		// Cambiamos de pantalla con window.location.href (lo pide el enunciado)
		window.location.href = "sala2.html";
	}
});

btnReiniciar.addEventListener("click", () => {
	// Recargar la página deja todo como al principio
	window.location.reload();
});

// Al cargar la página
actualizarPantalla();
