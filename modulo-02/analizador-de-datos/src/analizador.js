export function esGastoValido(gasto) { //Validación del dato
    return (
        gasto != null &&
        typeof gasto === "object" &&
        !Array.isArray(gasto) &&
        Number.isInteger(gasto.id) &&
        gasto.id > 0 &&
        typeof gasto.descripcion === "string" &&
        gasto.descripcion.trim() !== "" &&
        typeof gasto.categoria === "string" &&
        gasto.categoria.trim() !== "" &&
        typeof gasto.valor === "number" &&
        gasto.valor > 0|1323
    );
}
export function validarGastos(gastos){
    if (!Array.isArray(gastos)){
        throw new Error("El parámetro 'gastos' debe ser un Array");
    }
    if (!gastos.every(esGastoValido)){
        throw new Error("Todos los gastos deben ser válidos");
    }
    const identificadores = gastos.map((gasto) => gasto.id);
    if (new Set(identificadores).size !== identificadores.length){
        throw new Error("Los identificadores de los gastos deben ser únicos");
    }
    return true;
}
export function calcularTotal(gastos){
    return gastos.reduce((total, gasto) => total + gasto.valor, 0);
}
export function calcularPromedio(gastos){
    if (gastos.length === 0){
        return 0;
    }
    const total = calcularTotal(gastos);
    return total / gastos.length;
}
export function obtenerGastoMayor(gastos){
    if (gastos.length === 0){
        return null;
    }
    return gastos.reduce((gastoMayor, gasto) => {
        return gasto.valor > gastoMayor.valor ? gasto : gastoMayor; //si se cumple : si no se cumple
    }, gastos[0]);
}
export function obtenerGastoMenor(gastos){
    if (gastos.length === 0){
        return null;
    }
    return gastos.reduce((gastoMenor, gasto) => {
        return gasto.valor < gastoMenor.valor ? gasto : gastoMenor;
    });
}
export function calcularTotalesCategoria(gastos){
    return gastos.reduce((totales, gasto) => {
        const categoria = gasto.categoria;
        if (!totales[categoria]){
            totales[categoria] = 0; //Si la categoría no existe, se inicializa en 0 la categoría
        }
        totales[categoria] += gasto.valor; //Se suma el valor del gasto a la categoria 
        return totales;
    }, {});
}

//filtrar x categoria
export function filtrarGastosXCategoria(gastos, categoria){
    return gastos.filter(gasto => gasto.categoria === categoria);
}

//obtener categoria mas costoso
export function obtenerCategoriaMasCostosa(gastos){
    const totales = calcularTotalesPorCategoria(gastos);
    const categoriaMayor = Object.entries(totales).reduce((mayor, actual) => { //object.entries convierte el objeto en un arreglo
        return actual[1] > mayor[1] ? actual : mayor; //[1] trae la posición 1 de cada arreglo (el valor)
    });
    return {
        categoria : categoriaMayor[0],
        total: categoriaMayor[1]
    };
}

//obtener gastos por id
export function obtenerGastoPorId(gastos, id){
    const gasto = gastos.find(gasto => gasto.id === id);
    return gasto || null;
}

//ordenar valores de mayor a menor
export function ordenarGastosDesc(gastos){
    const gastosOrdenados = [...gastos].sort((gasto1, gasto2) => gasto2.valor - gasto1.valor);
    return gastosOrdenados;
}