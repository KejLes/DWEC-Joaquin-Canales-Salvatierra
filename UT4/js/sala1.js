const CAJA_INICIAL = {
	bloqueada: true,
	codigo: "4721",
	intentos: 0,
	contenido: {
		objeto: "Tarjeta de acceso",
		texto: "ARCHIVO - Nivel 2"
	}
};

const despacho = {
	nombre: "Despacho del Dr. Vidal",
	maxIntentos: 3,
	alarmas: 0,
	puertaAbierta: false,

	descripciones: {
		escritorio: "Una nota pegada: «El primer dígito es el número de patas de una silla».",
		cuadro: "Detrás del cuadro alguien ha escrito a lápiz: «2º → 7».",
		agenda: "En la última página: «Tercer dígito = días de la semana menos cinco».",
		papelera: "Un papel arrugado: «El último es el número más pequeño que no es cero».",
		lampara: "La bombilla parpadea. No hay nada más."
	},

	cajaFuerte: structuredClone(CAJA_INICIAL),

	examinar(elemento) {
		return this.descripciones[elemento] ?? "No ves nada interesante.";
	},

	probarCodigo(codigo) {
		if (!this.cajaFuerte.bloqueada) {
			return "La caja fuerte ya está abierta.";
		}

		if (codigo === this.cajaFuerte.codigo) {
			this.cajaFuerte.bloqueada = false;
			return "¡Clic! La caja fuerte se abre.";
		}

		this.cajaFuerte.intentos++;

		if (this.cajaFuerte.intentos >= this.maxIntentos) {
			this.reiniciarCaja();
			return "¡ALARMA! Demasiados intentos. La caja fuerte se ha reiniciado.";
		}

		return `Código incorrecto. Te quedan ${this.maxIntentos - this.cajaFuerte.intentos} intentos.`;
	},

	reiniciarCaja() {
		this.cajaFuerte = structuredClone(CAJA_INICIAL);
		this.alarmas++;
	},

	abrirPuerta() {
		if (this.cajaFuerte.bloqueada) {
			return false;
		}
		this.puertaAbierta = true;
		return true;
	}
};

const descripcion = document.getElementById("descripcion");
const inputCodigo = document.getElementById("codigo");
const btnProbar = document.getElementById("btnProbar");
const mensaje = document.getElementById("mensaje");
const intentos = document.getElementById("intentos");
const tarjeta = document.getElementById("tarjeta");
const textoTarjeta = document.getElementById("textoTarjeta");
const btnPuerta = document.getElementById("btnPuerta");
const btnReiniciar = document.getElementById("btnReiniciar");

function actualizarPantalla() {
	//TODO
}

const elementos = ["escritorio", "cuadro", "agenda", "papelera", "lampara"];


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
		window.location.href = "sala2.html";
	}
});

btnReiniciar.addEventListener("click", () => {
	window.location.reload();
});

actualizarPantalla();
