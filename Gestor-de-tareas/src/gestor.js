
// Validacion individual de una tarea
export function tareaValida(tarea) {
    const estadosValidos = ["pendiente", "en_progreso", "completada"];

    return (
        tarea !== null &&
        typeof tarea === "object" &&
        !Array.isArray(tarea) &&
        Number.isInteger(tarea.id) &&
        tarea.id > 0 &&
        typeof tarea.titulo === "string" &&
        tarea.titulo.trim() !== "" &&
        typeof tarea.estado === "string" &&
        estadosValidos.includes(tarea.estado)
    );
}

// Validacion general de las tareas
export function validarTareas(tareas) {
    if (!Array.isArray(tareas)) {
        throw new Error("El parametro 'tareas' debe ser un Array");
    }

    if (!tareas.every(tareaValida)) {
        throw new Error("Todas las tareas deben ser validas");
    }

    const identificadores = tareas.map(tarea => tarea.id);

    if (new Set(identificadores).size !== identificadores.length) {
        throw new Error("Los identificadores de las tareas deben ser unicos");
    }

    return true;
}

// RF-01 Agregar tarea
export function agregarTarea(tareas, titulo) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
        throw new Error("El título no puede estar vacio");
    }

    const nuevoId = tareas.length > 0
        ? Math.max(...tareas.map(tarea => tarea.id)) + 1
        : 1;

    const nuevaTarea = {
        id: nuevoId,
        titulo: titulo.trim(),
        estado: "pendiente"
    };

    return [...tareas, nuevaTarea];
}

// RF-02 Listar tareas
export function listarTareas(tareas) {
    return [...tareas];
}

// RF-03 Buscar tarea por ID
export function buscarTareaPorId(tareas, id) {
    const tareaEncontrada = tareas.find(tarea => tarea.id === id);

    return tareaEncontrada || null;
}

// RF-04 Actualizar estado de la tarea
export function actualizarEstadoTarea(tareas, id, estado) {
    const estadosValidos = ["pendiente", "en_progreso", "completada"];

    if (!estadosValidos.includes(estado)) {
        throw new Error("Estado inválido");
    }

    const existeTarea = tareas.some(tarea => tarea.id === id);

    if (!existeTarea) {
        throw new Error("La tarea no existe");
    }

    return tareas.map(tarea =>
        tarea.id === id
            ? { ...tarea, estado }
            : tarea
    );
}

// RF-05 Eliminar una tarea
export function eliminarTarea(tareas, id) {
    return tareas.filter(tarea => tarea.id !== id);
}

// RF-06 Filtrar tareas por estado
export function filtrarPorEstado(tareas, estado) {
    const estadosPermitidos = ["pendiente", "en_progreso", "completada"];

    if (!estadosPermitidos.includes(estado)) {
        throw new Error("Estado no permitido");
    }

    return tareas.filter(tarea => tarea.estado === estado);
}

// RF-07 Obtener resumen de las tareas
export function obtenerResumen(tareas) {
    return tareas.reduce(
        (acumulador, tarea) => {
            acumulador[tarea.estado]++;
            return acumulador;
        },
        {
            pendiente: 0,
            en_progreso: 0,
            completada: 0
        }
    );
}

// RF-08 Preguntar si hay tareas pendientes
export function hayTareasPendientes(tareas) {
    return tareas.some(tarea => tarea.estado === "pendiente");
}

// RF-09 Preguntar si todas las tareas estan completadas
export function estanTodasCompletadas(tareas) {
    if (tareas.length === 0) {
        return false;
    }

    return tareas.every(tarea => tarea.estado === "completada");
}

// RF-10 Ordenar las tareas por titulo
export function ordenarTareasPorTitulo(tareas) {
    return [...tareas].sort((tarea1, tarea2) =>
        tarea1.titulo.localeCompare(tarea2.titulo)
    );
}

// RF-11 Obtener los titulos de las tareas
export function obtenerTitulos(tareas) {
    return tareas.map(tarea => tarea.titulo);
}
