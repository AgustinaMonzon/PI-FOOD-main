# 🥗 PI-FOOD

**Aplicación web para explorar, buscar, filtrar y crear recetas de cocina.**

PI-FOOD es una aplicación web Full Stack que permite descubrir recetas, consultar información detallada sobre cada preparación, aplicar filtros y crear recetas propias.

El frontend está desarrollado con **React y Redux**, mientras que el backend utiliza **Node.js, Express, Sequelize y PostgreSQL**.

El proyecto nació como trabajo práctico integrador individual del bootcamp **Soy Henry**, dentro de la formación Full Stack Developer. Posteriormente, continué desarrollándolo de manera personal, incorporando mejoras en el diseño, la estructura de los datos, la arquitectura del backend y la experiencia de usuario.

---

## 📸 Capturas de pantalla

### Landing Page

![Landing Page](landinPage.jpeg)

### Inicio – Exploración de recetas

![Home](home.png)

### Detalle de una receta

![Detalle de receta](detail.png)

### Creación de recetas

![Crear receta](crearReceta.png)

---

## 🎯 Origen y propósito del proyecto

PI-FOOD tiene su origen en el proyecto individual **Henry Food**, realizado como parte de la formación Full Stack Developer de Soy Henry.

El objetivo inicial consistía en desarrollar una aplicación que permitiera consultar recetas provenientes de una API externa, buscar preparaciones por nombre, filtrar por tipos de dieta, ordenar resultados y crear recetas propias.

A partir de esa primera versión, decidí continuar trabajando en el proyecto para ampliar sus posibilidades y mejorar distintos aspectos de su implementación.

Entre las principales mejoras incorporadas se encuentran:

- Renovación de la interfaz visual y los estilos.
- Mejoras en la presentación de las tarjetas y los detalles de las recetas.
- Ampliación de la información almacenada de cada preparación.
- Incorporación de PostgreSQL como fuente principal de datos.
- Desarrollo de scripts para importar, recuperar y procesar información.
- Organización de los procesos de traducción de recetas.
- Mejoras en la estructura y el funcionamiento del backend.

Este proceso me permitió profundizar mis conocimientos en desarrollo Full Stack, integración entre frontend y backend, manejo de estados, modelado de datos, consultas a bases de datos y construcción de interfaces web.

---

## ✨ Funcionalidades

### 🔎 Exploración y búsqueda de recetas

- Visualización de recetas disponibles.
- Búsqueda por nombre.
- Paginación de resultados.
- Filtrado por tipo de dieta.
- Filtrado por categoría de plato.
- Ordenamiento alfabético ascendente y descendente.
- Ordenamiento por puntuación de salud.
- Ordenamiento por cantidad de likes.

### 🍽️ Detalle de las recetas

Cada receta cuenta con una vista individual que permite consultar:

- Título e imagen.
- Descripción de la preparación.
- Tiempo estimado de elaboración, cuando está disponible.
- Cantidad de porciones.
- Puntuación de salud y likes.
- Tipos de dieta y categorías asociadas.
- Ingredientes.
- Pasos de preparación.
- Información traducida al español cuando está disponible.

### 📝 Creación de recetas

La aplicación permite incorporar preparaciones propias mediante un formulario que incluye:

- Título de la receta.
- URL de imagen.
- Descripción.
- Puntuaciones.
- Selección de tipos de dieta.
- Pasos de preparación.

---

## 🛠️ Tecnologías utilizadas

### Frontend

- React 17
- React Router DOM 5
- Redux
- React Redux
- Redux Thunk
- Axios
- JavaScript
- HTML5
- CSS3

### Backend

- Node.js
- Express
- Sequelize
- PostgreSQL
- Axios
- dotenv

### Fuente de datos externa

- **Spoonacular API:** utilizada para obtener información inicial de recetas y complementar los datos almacenados.

---

## 📁 Estructura del proyecto

```text
PI-FOOD-main/
│
├── api/
│   ├── data/
│   │   └── recetas.json
│   │
│   ├── src/
│   │   ├── Controladoras/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── db.js
│   │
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
│   │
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

---

## 🗄️ Base de datos

El backend utiliza **PostgreSQL** como sistema de gestión de bases de datos y **Sequelize** como ORM para definir modelos, relaciones y realizar consultas.

Los modelos principales son:

**Recipe**

Almacena la información de las recetas, incluyendo:

- Identificador.
- Título y descripción.
- Imagen.
- Puntuaciones.
- Ingredientes.
- Pasos de preparación.
- Tiempo de elaboración.
- Porciones.
- Características alimentarias.
- Categorías y datos complementarios.

**Diet**

Almacena los distintos tipos de dieta disponibles.

**Relación Recipe-Diet**

Implementa una relación muchos a muchos, permitiendo asociar varias dietas a una receta y varias recetas a un mismo tipo de dieta.

Las recetas se consultan desde PostgreSQL, que funciona como fuente principal de datos de la aplicación. De esta manera, no es necesario realizar una consulta a Spoonacular cada vez que un usuario navega por el sitio.

---

## 🔌 Endpoints principales

El backend expone los siguientes endpoints:

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/recipes` | Obtiene todas las recetas. |
| GET | `/recipes?name=pasta` | Busca recetas por nombre. |
| GET | `/recipes/:id` | Busca una receta por identificador. |
| GET | `/types` | Obtiene los tipos de dieta. |
| POST | `/recipe` | Crea una receta nueva. |

El servidor backend se ejecuta por defecto en el puerto **3001**.

---

## ⚙️ Instalación y ejecución local

### Requisitos previos

Antes de comenzar, es necesario contar con:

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

```text
http://localhost:3001
```

Para realizar la importación inicial de recetas, detener el servidor después de que la sincronización haya finalizado.

### 5. Importar las recetas iniciales

Desde la carpeta `api`, ejecutar:

```bash
node importarRecetas.js
```

El script lee las recetas del archivo `api/data/recetas.json`, las registra en PostgreSQL y crea las asociaciones correspondientes con sus tipos de dieta.

Esta importación inicial debe realizarse una vez sobre la base de datos.

### 6. Volver a iniciar el backend

```bash
npm start
```

### 7. Instalar e iniciar el frontend

Abrir otra terminal, regresar a la carpeta raíz del proyecto y ejecutar:

```bash
cd client
npm install
npm start
```

La aplicación estará disponible en:

```text
http://localhost:3000
```

---

## 🔄 Procesamiento y enriquecimiento de datos

El proyecto incluye scripts específicos para importar, recuperar y procesar información de las recetas.

| Script | Función |
|---|---|
| `importarRecetas.js` | Importa las recetas iniciales desde el archivo JSON hacia PostgreSQL. |
| `recuperarDatosSpoonacular.js` | Consulta Spoonacular para complementar información, como ingredientes y pasos de preparación. |
| `prepararTraducciones.js` | Prepara un archivo con recetas pendientes de traducción. |
| `importarTraducciones.js` | Incorpora las traducciones disponibles a la base de datos. |

Para ejecutar `recuperarDatosSpoonacular.js`, es necesario configurar la variable de entorno:

```env
SPOONACULAR_API_KEY=tu_clave_de_api
```

El proceso de enriquecimiento y traducción es complementario a la importación inicial. Permite ampliar progresivamente la información disponible en la aplicación.

---

## 🚧 Estado actual del proyecto

PI-FOOD se encuentra en desarrollo y funciona en entorno local.

La aplicación cuenta con las funcionalidades principales de exploración, búsqueda, filtrado, visualización de detalles y creación de recetas.

Actualmente no dispone de un despliegue público. Se continúa trabajando en mejoras de experiencia de usuario, validaciones, tratamiento de errores, traducciones y organización de los datos.

---

## 🚀 Próximas mejoras

Entre los objetivos para futuras versiones se encuentran:

- Mejorar las validaciones y las respuestas del formulario de creación.
- Incorporar estados de carga y mensajes de error más claros.
- Optimizar la experiencia en dispositivos móviles.
- Ampliar y completar las traducciones.
- Mejorar el manejo de errores entre frontend y backend.
- Incorporar y ampliar las pruebas automatizadas.
- Optimizar consultas y procesos de almacenamiento.
- Configurar el despliegue del frontend y backend.

---

## 👩‍💻 Sobre el proyecto

**PI-FOOD** es un proyecto académico iniciado durante mi formación como Full Stack Developer en Soy Henry y continuado mediante trabajo y mejoras personales.

Representa una experiencia práctica de aprendizaje, desarrollo y evolución de una aplicación web completa, desde su primera implementación hasta la incorporación de nuevas funcionalidades y mejoras en su arquitectura.

**Tecnologías, aprendizaje y desarrollo en constante evolución.**

