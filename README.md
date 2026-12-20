# TaskEasy – Gestor de tareas

## 1. Descripción del proyecto

TaskEasy es una aplicación web fullstack para gestionar tareas personales.

Permite crear, consultar, editar, completar y eliminar tareas. Cada tarea contiene un título, una descripción, un estado y una prioridad.

El proyecto se ha desarrollado utilizando React, Node.js, Express y MongoDB.

## 2. Tecnologías utilizadas

- React y Vite para el frontend.
- Node.js y Express para el backend.
- MongoDB Atlas como base de datos.
- Mongoose para gestionar los datos.
- Axios para las peticiones HTTP.
- Git y GitHub para el control de versiones.

## 3. Funcionalidades

- Crear tareas.
- Consultar el listado de tareas.
- Editar tareas.
- Eliminar tareas.
- Marcar tareas como completadas o pendientes.
- Asignar prioridades: baja, media y alta.
- Guardar los datos de forma persistente en MongoDB.

## 4. Estructura del proyecto

```text
taskeasy/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── services/
│       ├── App.jsx
│       └── App.css
├── tests/
│   └── tasks.http
├── PLAN.md
├── AGENTS.md
├── SKILLS.md
├── TASKS.md
└── README.md
```

## 5. Instalación y ejecución

### Requisitos

- Node.js y npm.
- Una cuenta y base de datos MongoDB Atlas.

### Backend

Desde la carpeta principal:

```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de `backend/` con estas variables:

```env
PORT=5001
MONGO_URI=TU_URI_DE_MONGODB
```

Iniciar el backend:

```bash
npm run dev
```

### Frontend

Abrir otra terminal y ejecutar:

```bash
cd frontend
npm install
npm run dev
```

Abrir en el navegador la dirección:

```text
http://localhost:5173
```

## 6. API REST

La API utiliza la dirección base:

```text
http://localhost:5001/api/tasks
```

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/tasks | Consultar tareas |
| POST | /api/tasks | Crear tarea |
| PUT | /api/tasks/:id | Editar tarea |
| DELETE | /api/tasks/:id | Eliminar tarea |

## 7. Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de apoyo durante el desarrollo.

Se empleó para:
- Planificar la estructura de la aplicación.
- Orientar la creación del backend y frontend.
- Generar ejemplos de código para componentes y controladores.
- Explicar las operaciones CRUD.
- Ayudar a resolver problemas de configuración.
- Preparar la documentación del proyecto.

### Ejemplos de prompts utilizados

1. «Ayúdame a crear una aplicación fullstack sencilla para gestionar tareas con React, Node.js, Express y MongoDB».
2. «Explícame paso a paso cómo crear una API REST con operaciones CRUD utilizando Express y Mongoose».
3. «Ayúdame a conectar un frontend React con un backend mediante Axios».
4. «Ayúdame a comprobar las operaciones GET, POST, PUT y DELETE».

### Revisión del código generado

El código propuesto por la IA se incorporó progresivamente y se comprobó mediante pruebas en el navegador y peticiones HTTP.

Durante el desarrollo fue necesario revisar la configuración de los puertos para evitar conflictos y comprobar la conexión con MongoDB.

## 8. Reflexión final

El desarrollo de TaskEasy ha permitido practicar la creación de una aplicación fullstack, la comunicación entre frontend y backend y la persistencia de datos en MongoDB.

La inteligencia artificial ha servido como herramienta de apoyo para aprender, organizar el trabajo y resolver dudas. También ha sido necesario probar las funcionalidades y comprobar los resultados para asegurar que la aplicación funciona correctamente.

## 9. Autoría

Proyecto académico desarrollado como parte de una PEC.

## Aplicación desplegada

TaskEasy está disponible online:

- **Frontend:** [Pega aquí tu enlace público de Vercel]
- **Backend API:** https://taskeasy-1.onrender.com

La aplicación permite crear, consultar, editar y eliminar tareas. Los datos se almacenan en MongoDB Atlas.

### Despliegue

- Frontend desplegado en Vercel.
- Backend desplegado en Render.
- Base de datos alojada en MongoDB Atlas.