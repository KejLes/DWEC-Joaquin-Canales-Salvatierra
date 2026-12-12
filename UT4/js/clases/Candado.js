// ===========================================================
// CLASE BASE: Candado
//
// [REQUISITO SALA 3] Clase con propiedades y métodos privados y estáticos.
// [REQUISITO SALA 3] Guardada en un módulo y exportada para importarla después.
// ===========================================================

// "export default": es la exportación principal del módulo.
// Al importarla se escribe sin llaves: import Candado from "./Candado.js";
export default class Candado {

    // [REQUISITO SALA 3] Propiedades privadas (empiezan por #).
    // Solo se pueden usar DENTRO de esta clase. Ni desde fuera ni desde
    // las clases hijas: candado.#solucion daría error de sintaxis.
    // Así nadie puede "hacer trampa" leyendo la solución desde la consola.
    #solucion;
    #intentos = 0;

    // [REQUISITO SALA 3] Propiedades estáticas.
    // Pertenecen a la CLASE, no a cada objeto: se usan con Candado.total,
    // no con miCandado.total. Las comparten todos los candados creados,
    // incluidos los de las clases hijas.
    static total = 0;
    static abiertos = 0;

    constructor(nombre, acertijo, solucion) {
        this.nombre = nombre;           // Propiedades públicas
        this.acertijo = acertijo;
        this.abierto = false;
        this.#solucion = solucion;      // Propiedad privada

        // Cada vez que se crea un candado (de cualquier tipo) sumamos uno
        Candado.total++;
    }

    // Getter: permite LEER los intentos desde fuera (candado.intentos)
    // pero no modificarlos, porque no hay setter.
    get intentos() {
        return this.#intentos;
    }

    // Comprueba que la respuesta tiene un formato válido.
    // Si no lo tiene, LANZA una excepción con throw.
    // Las clases hijas pueden sobrescribirlo para añadir más comprobaciones.
    validar(respuesta) {
        if (respuesta.trim() === "") {
            throw new Error("La respuesta no puede estar vacía.");
        }
    }

    // Prepara la respuesta antes de compararla con la solución.
    // Las clases hijas lo sobrescriben según el tipo de candado.
    normalizar(respuesta) {
        return respuesta.trim();
    }

    // Intenta abrir el candado. Devuelve true si se abre y false si no.
    // Puede lanzar una excepción (desde validar), que se captura en sala3.js.
    abrir(respuesta) {
        if (this.abierto) {
            return true;
        }

        // Si validar lanza un error, la ejecución se detiene aquí
        // y no se suma el intento.
        this.validar(respuesta);
        this.#intentos++;

        if (this.#comprobar(respuesta)) {
            this.abierto = true;
            Candado.abiertos++;
            return true;
        }
        return false;
    }

    // [REQUISITO SALA 3] Método privado: solo se puede llamar desde dentro de la clase.
    // "this.normalizar" usará la versión de la clase hija si la ha sobrescrito.
    #comprobar(respuesta) {
        return this.normalizar(respuesta) === this.#solucion;
    }

    // [REQUISITO SALA 3] Método estático: se llama con Candado.todosAbiertos()
    static todosAbiertos() {
        return Candado.abiertos === Candado.total;
    }
}
