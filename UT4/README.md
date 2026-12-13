# El laboratorio abandonado — Escape room (DWEC, Unidad 4)

Juego de escape con tres salas. Cada sala se abre resolviendo retos que usan las
estructuras de datos de la unidad.

## Cómo ejecutarlo

Abrir `index.html` con **Live Server** (o cualquier servidor local).
Con doble clic (`file://`) la sala 3 no funciona: el navegador bloquea los `import` de los módulos.

## Estructura

```
escape-room/
├── index.html            Portada
├── sala1.html            Sala 1: el despacho (objetos)
├── sala2.html            Sala 2: el archivo (arrays, Map, Set)
├── sala3.html            Sala 3: la puerta (clases y módulos)
├── css/estilos.css
└── js/
    ├── index.js
    ├── sala1.js
    ├── sala2.js
    ├── sala3.js          (módulo: importa las clases)
    └── clases/
        ├── Candado.js            Clase base
        ├── CandadoNumerico.js    Hereda de Candado
        └── CandadoPalabra.js     Hereda de Candado
```

## Soluciones

| Sala | Solución |
|------|----------|
| 1 | Código `4721` |
| 2 | Palabra `VIDA` |
| 3 | `5`, `reloj`, `12` |

## Dónde está cada requisito

En el código, busca las etiquetas `[REQUISITO SALA X]`, `[REQUISITO GENERAL]` y `[TEMARIO]`.

| Requisito | Dónde |
|-----------|-------|
| **Sala 1** Objeto con propiedades simples | `sala1.js` → `despacho.nombre`, `maxIntentos`, `alarmas`, `puertaAbierta` |
| **Sala 1** Propiedad con funciones | `sala1.js` → métodos `examinar`, `probarCodigo`, `reiniciarCaja`, `abrirPuerta` |
| **Sala 1** Propiedad con objetos anidados | `sala1.js` → `cajaFuerte.contenido` |
| **Sala 1** Clonación | `sala1.js` → `structuredClone(CAJA_INICIAL)` (al crear el objeto y en `reiniciarCaja`) |
| **Sala 2** 3 métodos de arrays | `sala2.js` → `filter`, `sort`, `map`, `join` en `calcularPalabraSecreta` y `mostrarPistas` |
| **Sala 2** Map y Set de pistas | `sala2.js` → `pistas` (Map) y `pistasEncontradas` (Set) |
| **Sala 2** Spread | `sala2.js` → `[...pistasEncontradas]` en `mostrarPistas` |
| **Sala 2** Desestructuración | `sala2.js` → `const { nombre } = ...`, `const { texto } = ...` |
| **Sala 2** Array.from | `sala2.js` → `Array.from(pistas.keys())` y `Array.from(pistas.values())` |
| **Sala 3** Herencia | `CandadoNumerico.js` y `CandadoPalabra.js` → `extends Candado`, `super` |
| **Sala 3** Privados | `Candado.js` → `#solucion`, `#intentos`, `#comprobar()` |
| **Sala 3** Estáticos | `Candado.js` → `static total`, `static abiertos`, `static todosAbiertos()` |
| **Sala 3** Módulos | `export default` en cada clase, `import` en los hijos y en `sala3.js` |
| **General** Excepciones | `Candado.js` / `CandadoNumerico.js` → `throw`; `sala3.js` → `try...catch` |
| Temario: `?.` | `sala1.js` → `actualizarPantalla` |
| Temario: `instanceof` | `sala3.js` → `crearCandados` |

## Cómo se conectan las salas

- Al superar una sala se guarda en `sessionStorage` (por ejemplo `sala1 = "superada"`)
  y se cambia de página con `window.location.href`.
- Las salas 2 y 3 comprueban al empezar que la anterior está superada; si no, vuelven a la portada.
- "Reiniciar sala" usa `window.location.reload()`.
- "Empezar" y "Volver a jugar" hacen `sessionStorage.clear()`.

## Orden de estudio y commits

Cada paso es un commit (11 en total; el enunciado pide mínimo 10 y al menos uno por semana).

1. **Estructura base y portada:** `index.html`, `css/estilos.css`, `js/index.js`
2. **Sala 1, HTML y objeto:** `sala1.html` y el objeto `despacho` con sus propiedades y métodos
3. **Sala 1, eventos y pantalla:** botones de examinar, probar código, `actualizarPantalla`
4. **Sala 1, clonación:** `CAJA_INICIAL`, `structuredClone`, `reiniciarCaja`, alarma, `?.`, paso a sala 2
5. **Sala 2, HTML y datos:** `sala2.html`, el Map `pistas`, el Set `pistasEncontradas`, control de acceso
6. **Sala 2, botones dinámicos:** `crearBotones` con `Array.from`, `examinarObjeto`, `mostrarPistas`
7. **Sala 2, palabra secreta:** `calcularPalabraSecreta` y botón comprobar
8. **Clase base:** `js/clases/Candado.js`
9. **Clases hijas:** `CandadoNumerico.js` y `CandadoPalabra.js`
10. **Sala 3:** `sala3.html` y `sala3.js` (imports, `instanceof`, `try...catch`, victoria)
11. **README**

## Preguntas que conviene saber responder

- ¿Por qué `structuredClone` y no `cajaFuerte: CAJA_INICIAL`? → Copia por referencia frente a copia profunda.
- ¿Por qué no se clona el `despacho` entero con `structuredClone`? → Tiene métodos y no se pueden clonar funciones.
- ¿Por qué hace falta `Array.from` (o spread) con un Map o un Set? → `keys()`, `values()` y un Set no son arrays: no tienen `map` ni `filter`.
- ¿Por qué los eventos se asignan en un bucle aparte después de los `innerHTML +=`?
- ¿Desde dónde se puede usar `#solucion`? ¿Y desde `CandadoNumerico`?
- ¿Qué diferencia hay entre `Candado.total` y `candado.nombre`?
- ¿Qué devuelve `candadoNumerico instanceof Candado`?
- ¿Qué pasa si quitas el `try...catch` y el usuario deja la respuesta vacía?
- ¿Por qué `sala3.js` lleva `type="module"` y no necesita `defer`?
