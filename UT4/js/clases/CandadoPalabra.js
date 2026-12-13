// ===========================================================
// CLASE HIJA: CandadoPalabra
//
// [REQUISITO SALA 3] Clase con herencia: hereda de Candado con "extends".
// [REQUISITO SALA 3] Guardada en un módulo.
// ===========================================================

import Candado from "./Candado.js";

export default class CandadoPalabra extends Candado {

    constructor(nombre, acertijo, solucion) {
        // La solución se guarda en minúsculas para compararla después
        super(nombre, acertijo, solucion.toLowerCase());
        this.tipo = "Palabra";
    }

    // Sobrescribimos normalizar: reutilizamos el del padre (quita espacios)
    // y además pasamos a minúsculas, para que "RELOJ" y "reloj" valgan igual.
    normalizar(respuesta) {
        return super.normalizar(respuesta).toLowerCase();
    }
}
