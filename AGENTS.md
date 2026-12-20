# AGENTS.md

# Normas de desarrollo de TaskEasy

## 1. Organización del código

- Mantener separado el frontend y el backend.
- Utilizar componentes reutilizables en React.
- Separar las rutas, controladores y modelos del backend.
- Utilizar nombres de archivos y variables claros.

## 2. Backend

- Utilizar Express para crear la API REST.
- Utilizar Mongoose para comunicarse con MongoDB.
- Mantener las operaciones CRUD organizadas en controladores.
- Enviar y recibir información mediante JSON.
- Gestionar los errores y los recursos que no existan.

## 3. Frontend

- Utilizar React y componentes funcionales.
- Gestionar los datos mediante useState y useEffect.
- Utilizar Axios para las peticiones HTTP.
- Mantener una interfaz sencilla y fácil de utilizar.

## 4. Seguridad

- Guardar las credenciales en variables de entorno.
- No subir el archivo `.env` a GitHub.
- Mantener un archivo `.env.example` sin credenciales reales.

## 5. Uso de inteligencia artificial

- Utilizar ChatGPT como herramienta de apoyo.
- Revisar el código generado antes de utilizarlo.
- Comprobar manualmente que las funcionalidades funcionan.
- Corregir los errores detectados durante el desarrollo.

## 6. Criterios de calidad

- Mantener el código organizado y legible.
- Comprobar las operaciones CRUD.
- Evitar duplicaciones innecesarias.
- Documentar las funcionalidades principales.