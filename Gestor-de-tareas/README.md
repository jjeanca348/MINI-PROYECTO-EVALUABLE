# Gestor de tareas en JavaScript

## 1. Descripción del proyecto

El **Gestor de tareas** es una aplicación desarrollada en JavaScript que permite administrar actividades mediante una interfaz de consola. Su objetivo es facilitar el registro, consulta, actualización, eliminación y organización de tareas.

El proyecto fue desarrollado como parte de la actividad evaluable del Módulo II de JavaScript, aplicando conceptos fundamentales como funciones, arreglos, objetos, módulos ES y métodos de manipulación de colecciones.

La información se almacena temporalmente en un arreglo de objetos en memoria, por lo que los datos no se conservan cuando finaliza la ejecución del programa.

## 2. Objetivos

- Desarrollar funciones que permitan administrar tareas.
- Utilizar objetos para representar la información de cada tarea.
- Aplicar métodos de arreglos para consultar, modificar y organizar información.
- Implementar validaciones para evitar datos incorrectos.
- Evitar modificaciones innecesarias de los arreglos originales.
- Realizar pruebas para verificar el funcionamiento de las funcionalidades.

## 3. Tecnologías utilizadas

- **JavaScript:** lenguaje de programación utilizado para desarrollar la aplicación.
- **Node.js 20 o superior:** entorno de ejecución de JavaScript.
- **Visual Studio Code:** editor de código utilizado para el desarrollo.
- **Node.js Test Runner:** herramienta nativa para ejecutar pruebas automatizadas.
- **Git y GitHub:** herramientas para el control de versiones y almacenamiento del proyecto.

## 4. Estructura del proyecto

```text
gestor-tareas/
│
├── package.json
├── README.md
│
├── src/
│   ├── tareas.js
│   └── main.js
│
└── tests/
    └── tareas.test.js
```

### Descripción de los archivos

- **package.json:** contiene la configuración del proyecto y permite utilizar módulos ES.
- **README.md:** contiene la documentación e instrucciones del proyecto.
- **src/tareas.js:** contiene las funciones encargadas de administrar las tareas.
- **src/main.js:** ejecuta y muestra las operaciones del gestor en la consola.
- **tests/tareas.test.js:** contiene las pruebas automatizadas para verificar el funcionamiento de las funciones.

## 5. Estructura de una tarea

Cada tarea se representa mediante un objeto con tres propiedades:

```javascript
const tarea = {
    id: 1,
    titulo: "Estudiar JavaScript",
    estado: "pendiente"
};
```

| Propiedad | Descripción |
|---|---|
| id | Identificador único y entero positivo. |
| titulo | Nombre o descripción de la tarea. |
| estado | Situación actual de la tarea. |

Los estados permitidos son:

- `pendiente`
- `en_progreso`
- `completada