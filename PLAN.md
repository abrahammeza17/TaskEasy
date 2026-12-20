# PLAN.md

# Planificación del proyecto TaskEasy

## 1. Descripción del proyecto

TaskEasy es una aplicación web sencilla para gestionar tareas personales. Permite crear, consultar, editar, completar y eliminar tareas.

El objetivo es desarrollar una aplicación fullstack que utilice React para el frontend, Node.js y Express para el backend y MongoDB para almacenar los datos.

## 2. Tecnologías utilizadas

- **Frontend:** React y Vite.
- **Backend:** Node.js y Express.
- **Base de datos:** MongoDB Atlas.
- **ODM:** Mongoose.
- **Comunicación:** API REST mediante JSON.
- **Herramientas:** Visual Studio Code, Git y GitHub.
- **IA:** ChatGPT como apoyo durante el desarrollo.

## 3. Funcionalidades principales

- Crear nuevas tareas.
- Mostrar todas las tareas.
- Editar tareas existentes.
- Eliminar tareas.
- Cambiar el estado de una tarea entre pendiente y completada.
- Asignar prioridad baja, media o alta.

## 4. Estructura del proyecto

- `backend/`: contiene el servidor, modelos, rutas y controladores.
- `frontend/`: contiene la aplicación React, componentes y servicios.
- `tests/`: contiene las pruebas de la API mediante peticiones HTTP.

## 5. Fases de desarrollo

1. Crear la estructura inicial del proyecto.
2. Configurar el backend con Express y MongoDB.
3. Crear el modelo de tareas y las rutas CRUD.
4. Desarrollar la interfaz con React.
5. Conectar el frontend con el backend.
6. Comprobar las operaciones CRUD.
7. Preparar la documentación y las pruebas.
8. Subir el proyecto a GitHub y preparar el despliegue.

## 6. Resultado esperado

Obtener una aplicación web funcional que permita gestionar tareas y almacene la información de forma persistente en MongoDB.