import {gastos} from "../src/datos.js";
 import {
    validarGastos,
    calcularTotal,
    calcularPromedio,
    obtenerGastoMayor,
    obtenerGastoMenor,
    calcularTotalesXCategoria,
 } from "./analizador.js";
 validarGastos(gastos);

 console.log("=== Analisis de Gastos ===");
 console.log("\n GASTOS REGISTRADOS:" );
console.table(gastos.map(({id, descripcion, categoria, valor}) => ({
   id, descripcion, categoria, valor: `$${valor.toLocaleString("es-CO")}`
 })));