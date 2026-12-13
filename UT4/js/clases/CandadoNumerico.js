// ===========================================================
// CLASE HIJA: CandadoNumerico
//
// [REQUISITO SALA 3] Clase con herencia: hereda de Candado con "extends".
// [REQUISITO SALA 3] Guardada en un módulo.
// ===========================================================

// Importamos la clase padre desde su módulo
import Candado from "./Candado.js";

export default class CandadoNumerico extends Candado {

    constructor(nombre, acertijo, solucion) {
        // super(...) llama al constructor de la clase padre (Candado).
        // Es obligatorio llamarlo antes de usar "this" en una clase hija.
        super(nombre, acertijo, solucion);
        this.tipo = "Numérico";
    }

    // Sobrescribimos validar para añadir una comprobación más
    validar(respuesta) {
        // Primero hacemos la comprobación del padre (que no esté vacía)
        super.validar(respuesta);

        // Y después la propia de este tipo de candado
        if (isNaN(Number(respuesta))) {
            throw new Error("Este candado solo acepta números.");
        }
    }

    // Sobrescribimos normalizar: convertimos a número y de nuevo a texto
    // para que " 05 " y "5" se consideren la misma respuesta.
    normalizar(respuesta) {
        return String(Number(respuesta));
    }
}
