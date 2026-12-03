import { tarea as tareas } from "../src/tareas.js";
import {
    validarTareas,
    agregarTarea,
    listarTareas,
    buscarTareaPorId,
    actualizarEstadoTarea,
    eliminarTarea,
    filtrarPorEstado,
    obtenerResumen,
    hayTareasPendientes,
    estanTodasCompletadas,
    ordenarTareasPorTitulo,
    obtenerTitulos,
} from "./gestor.js";

validarTareas(tareas);
console.log("=== GESTOR DE TAREAS ===");
console.log("\n Tareas Registradas:");
console.table(tareas.map(({id, titulo, estado}) => ({
    id, titulo, estado })));

// Agregar tarea
const titulo = "Estudiar software";
let tareasActuales = agregarTarea(tareas, titulo);

console.log("\n=== Agregar Tarea ===");
console.log("Tarea agregada:");
console.table([tareasActuales[tareasActuales.length - 1]]);

// Listar tareas
console.log("\n=== Listar Tareas ===");
console.log("Listado de tareas:");
console.table(listarTareas(tareasActuales).map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Buscar tarea por ID
const idBuscar = tareasActuales[tareasActuales.length - 1].id;
const tareaEncontrada = buscarTareaPorId(tareasActuales, idBuscar);

console.log("\n=== Buscar Tarea por ID ===");
console.log("Tarea encontrada:");
console.table(tareaEncontrada ? [tareaEncontrada] : []);

// Actualizar estado de la tarea
const idActualizar = idBuscar;
tareasActuales = actualizarEstadoTarea(tareasActuales, idActualizar, "en_progreso");

console.log("\n=== Actualizar Estado ===");
console.log("Tarea actualizada:");
console.table(tareasActuales.filter(tarea => tarea.id === idActualizar));

// Eliminar tarea
const idEliminar = idBuscar;
tareasActuales = eliminarTarea(tareasActuales, idEliminar);

console.log("\n=== Eliminar Tarea ===");
console.log("Tareas despues de eliminar:");
console.table(tareasActuales.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Filtrar tareas por estado
const estadoBuscar = "pendiente";
const tareasFiltradas = filtrarPorEstado(tareasActuales, estadoBuscar);

console.log("\n=== Filtrar por Estado ===");
console.log(`Tareas con estado ${estadoBuscar}:`);
console.table(tareasFiltradas.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Obtener resumen de las tareas
const resumen = obtenerResumen(tareasActuales);

console.log("\n=== Resumen de Tareas ===");
console.table([resumen]);

// Comprobar si hay tareas pendientes
const hayPendientes = hayTareasPendientes(tareasActuales);

console.log("\n=== Hay Tareas Pendientes ===");
console.log("¿Hay tareas pendientes?", hayPendientes);

// Comprobar si todas las tareas estan completadas
const todasCompletadas = estanTodasCompletadas(tareasActuales);

console.log("\n=== Todas Estan Completadas ===");
console.log("¿Todas las tareas estan completadas?", todasCompletadas);

// Ordenar tareas por titulo
const tareasOrdenadas = ordenarTareasPorTitulo(tareasActuales);

console.log("\n=== Ordenar por Titulo ===");
console.table(tareasOrdenadas.map(({ id, titulo, estado }) => ({
    id, titulo, estado
})));

// Obtener titulos de las tareas
const titulos = obtenerTitulos(tareasActuales);

console.log("\n=== Orden Titulos ===");
console.table(titulos.map(titulo => ({ titulo })));

//Pruebas

// CP-01 Crear una tarea con titulo valido
const tituloTarea = "Estudiar mercadeo";
let tareasPrueba = agregarTarea(tareas, tituloTarea);

console.log("\n CP-01 Crear tarea:");
console.table([tareasPrueba[tareasPrueba.length - 1]]);

// CP-02 Crear una tarea con titulo compuesto solo por espacios
console.log("\n CP-02 Titulo vacio:");

try {
    agregarTarea(tareasPrueba, "   ");
} catch (error) {
    console.log("Error:", error.message);
}

// CP-03 Listar tareas cuando el arreglo esta vacio
const listadoVacio = listarTareas([]);

console.log("\n CP-03 Listar arreglo vacio:");
console.table(listadoVacio);

// CP-04 Buscar un ID inexistente
const tareaInexistente = buscarTareaPorId(tareasPrueba, 55);

console.log("\n CP-04 Buscar ID inexistente:");
console.log(tareaInexistente);

// CP-05 Actualizar una tarea existente a completada
const tareasActualizadas = actualizarEstadoTarea(
    tareasPrueba, 1, "completada"
);

console.log("\n CP-05 Actualizar tarea:");
console.table(tareasActualizadas);

// CP-06 Actualizar una tarea usando el estado cancelada
console.log("\n CP-06 Estado inválido:");

try {
    actualizarEstadoTarea(tareasPrueba, 1, "cancelada");
} catch (error) {
    console.log("Error:", error.message);
}

// CP-07 Eliminar una tarea por ID
const tareasEliminadas = eliminarTarea(tareasPrueba, 2);

console.log("\n CP-07 Eliminar tarea:");
console.table(tareasEliminadas);

// CP-08 Filtrar por el estado pendiente
const tareasPendientes = filtrarPorEstado(tareasPrueba, "pendiente");

console.log("\n CP-08 Filtrar pendientes:");
console.table(tareasPendientes);

// CP-09 Contar una tarea en cada estado
const resumenTarea = obtenerResumen(tareasPrueba);

console.log("\n CP-09 Resumen:");
console.table([resumenTarea]);

// CP-10 Consultar existencia de pendientes
const existenPendientes = hayTareasPendientes(tareasPrueba);

console.log("\n CP-10 ¿Hay tareas pendientes?");
console.log(existenPendientes);

// CP-11 Comprobar si todas estan completadas con arreglo vacio
const tareasCompletadas = estanTodasCompletadas([]);

console.log("\n CP-11 ¿Todas están completadas?");
console.log(tareasCompletadas);

// CP-12 Ordenar por titulo sin modificar el original
const tareasOrdenadasPorTitulo = ordenarTareasPorTitulo(tareasPrueba);

console.log("\n CP-12 Tareas ordenadas:");
console.table(tareasOrdenadasPorTitulo);

// CP-13 Obtener los titulos de tres tareas
const titulosTresTareas = obtenerTitulos(tareasPrueba);

console.log("\n CP-13 Obtener titulos:");
console.table(titulosTresTareas.map(titulo => ({ titulo })));