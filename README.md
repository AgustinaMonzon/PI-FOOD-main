# 🥗 PI-FOOD

**Aplicación web para explorar, buscar, filtrar y crear recetas de cocina.**

PediFood es una aplicación desarrollada con React y Redux en el frontend, y Node.js, Express, Sequelize y PostgreSQL en el backend. Permite descubrir recetas, consultar sus detalles, aplicar filtros y cargar nuevas preparaciones.

El proyecto nació como trabajo práctico integrador del bootcamp Henry y posteriormente continuó con mejoras personales en el diseño, la organización de los datos y la funcionalidad de la aplicación.

---

## 📸 Capturas de pantalla

### Landing Page

![Landing Page](./landinPage.jpeg)

### Inicio – Exploración de recetas

![Home](./home.png)

### Detalle de una receta

![Detalle](./detail.png)

### Creación de recetas

![Crear receta](./crearReceta.png)

---

## 🎯 Origen y propósito del proyecto

PediFood tiene su origen en el proyecto individual **Henry Food**, realizado como parte de la formación Full Stack Developer de Henry.

El objetivo original era desarrollar una aplicación que permitiera consultar recetas provenientes de una API externa, buscar por nombre, filtrar por dietas, ordenar resultados y crear recetas propias.

A partir de esa primera versión, continué trabajando en el proyecto para mejorar su presentación visual, ampliar la información almacenada y modificar la arquitectura del backend para utilizar PostgreSQL como fuente principal de datos.

Este proceso me permitió seguir practicando integración entre frontend y backend, manejo de estados, consultas a bases de datos, organización de información y desarrollo de interfaces.

## ✨ Funcionalidades

### Exploración de recetas

- Visualización de recetas disponibles.
- Búsqueda de recetas por nombre.
- Paginación de resultados.
- Filtros por tipo de dieta y categoría de plato.
- Ordenamiento alfabético.
- Ordenamiento por puntuación de salud y cantidad de likes.

### Detalle de recetas

- Visualización de imágenes y descripciones.
- Información sobre tiempos de preparación y porciones, cuando está disponible.
- Consulta de ingredientes y pasos de preparación.
- Información sobre puntuaciones y características de las recetas.
- Presentación de dietas y categorías asociadas.
- Visualización de información traducida cuando está disponible.

### Creación de recetas

- Formulario para cargar recetas propias.
- Ingreso de título, imagen y descripción.
- Carga de puntuaciones.
- Selección de tipos de dieta.
- Carga de pasos de preparación.

## 🛠️ Tecnologías utilizadas

### Frontend

- React 17
- React Router DOM 5
- Redux
- React Redux
- Redux Thunk
- Axios
- JavaScript
- HTML
- CSS

### Backend

- Node.js
- Express
- Sequelize
- PostgreSQL
- Axios
- dotenv

### Fuente de datos

- Spoonacular API: utilizada para obtener información inicial y complementar los datos de las recetas.

## 📁 Estructura del proyecto

```text
PI-FOOD-main/
│
├── api/
│   ├── data/
│   │   └── recetas.json
│   ├── src/
│   │   ├── Controladoras/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── db.js
│   ├── importarRecetas.js
│   ├── recuperarDatosSpoonacular.js
│   ├── prepararTraducciones.js
│   ├── importarTraducciones.js
│   ├── index.js
│   └── package.json
│
├── client/
│   ├── src/
│   │   ├── actions/
│   │   ├── components/
│   │   ├── reducer/
│   │   ├── store/
│   │   ├── App.css
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── landinPage.jpeg
├── home.png
├── detail.png
├── crearReceta.png
├── cooking.png
├── .gitignore
└── README.md
```

## 🗄️ Base de datos

El backend utiliza PostgreSQL y Sequelize para gestionar la información.

Los modelos principales son:

- **Recipe:** almacena los datos de las recetas, incluyendo título, descripción, imagen, puntuaciones, ingredientes, pasos y características.
- **Diet:** almacena los tipos de dieta.
- **Relación Recipe-Diet:** permite asociar varias dietas a una receta y varias recetas a una dieta.

Las recetas se consultan desde PostgreSQL, que funciona como fuente principal de datos de la aplicación. De esta manera, no es necesario realizar una consulta a Spoonacular cada vez que el usuario navega por el sitio.

## 🔌 Endpoints principales

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/recipes` | Obtiene todas las recetas. |
| GET | `/recipes?name=pasta` | Busca recetas por nombre. |
| GET | `/recipes/:id` | Busca recetas por identificador. |
| GET | `/types` | Obtiene los tipos de dieta. |
| POST | `/recipe` | Crea una receta nueva. |

El backend se ejecuta por defecto en el puerto `3001`.

## ⚙️ Instalación y ejecución local

### Requisitos previos

- Node.js 18 o superior.
- npm.
- PostgreSQL.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AgustinaMonzon/PI-FOOD-main.git
cd PI-FOOD-main
```

### 2. Crear y configurar la base de datos

Crear una base de datos PostgreSQL llamada `food`.

Dentro de la carpeta `api`, crear un archivo `.env` con las credenciales correspondientes:

```env
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
```

También se puede utilizar `DATABASE_URL` para configurar la conexión mediante una URL de PostgreSQL.

**Importante:** el archivo `.env` contiene información privada y no debe subirse al repositorio.

### 3. Instalar las dependencias del backend

Desde la raíz del proyecto:

```bash
cd api
npm install
```

### 4. Sincronizar la base de datos e iniciar el backend

```bash
npm start
```

Al iniciar, Sequelize sincroniza los modelos con PostgreSQL y crea las tablas necesarias sin eliminar los datos existentes.

El servidor queda disponible en:

`http://localhost:3001`

Para realizar la importación inicial de recetas, detener el servidor después de que la sincronización haya finalizado.

### 5. Importar las recetas iniciales

Desde la carpeta `api`, ejecutar:

```bash
node importarRecetas.js
```

El script lee las recetas del archivo `api/data/recetas.json`, las registra en PostgreSQL y crea las asociaciones correspondientes con sus dietas.

Esta importación inicial debe realizarse una vez sobre la base de datos.

### 6. Volver a iniciar el backend

```bash
npm start
```

### 7. Instalar e iniciar el frontend

Abrir otra terminal, volver a la carpeta raíz del proyecto y ejecutar:

```bash
cd client
npm install
npm start
```

La aplicación estará disponible en:

`http://localhost:3000`

## 🔄 Procesamiento y enriquecimiento de datos

El proyecto incluye scripts para trabajar con la información de las recetas:

- **importarRecetas.js:** importa las recetas iniciales desde el archivo JSON.
- **recuperarDatosSpoonacular.js:** consulta Spoonacular para complementar información, como ingredientes y pasos de preparación. Requiere una clave de API configurada mediante la variable de entorno `SPOONACULAR_API_KEY`.
- **prepararTraducciones.js:** prepara un archivo con recetas pendientes de traducción.
- **importarTraducciones.js:** incorpora las traducciones disponibles a la base de datos.

Estos procesos son complementarios. La importación inicial permite cargar las recetas y comenzar a trabajar con los datos almacenados.

## 🚧 Estado actual del proyecto

PiFood se encuentra en desarrollo y funciona en entorno local.

Actualmente no cuenta con un despliegue público. Se continúa trabajando en mejoras de experiencia de usuario, validaciones, tratamiento de errores, traducciones y organización de los datos.

## 🚀 Próximas mejoras

- Mejorar las validaciones y respuestas del formulario de creación.
- Incorporar estados de carga y mensajes de error más claros.
- Optimizar la experiencia en dispositivos móviles.
- Ampliar y completar las traducciones.
- Mejorar la documentación y las pruebas.
- Configurar el despliegue del frontend y backend.

---

**PiFood**
Proyecto académico de Henry, continuado y mejorado de manera personal.
