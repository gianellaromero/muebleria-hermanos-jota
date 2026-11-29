<div align="center">

<img src="./client/public/img/logo.svg" alt="Mueblería Hermanos Jota" width="190">

# 🪑 E-commerce Mueblería Hermanos Jota

### Aplicación web Full Stack · React + Node.js + Express + MongoDB

![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.2-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47A248?logo=mongodb&logoColor=white)

**Proyecto académico desarrollado durante los Sprints 3 a 8.**

</div>

---

## 🌐 Deploy

| Parte | Plataforma | Enlace |
|---|---|---|
| Frontend | Vercel | https://muebleria-hermanos-jota-sigma.vercel.app |
| API | Render | https://muebleria-hermanos-jota-api-amz5.onrender.com/api/productos |

> [!NOTE]
> La API usa el plan gratuito de Render: después de 15 minutos sin uso se apaga y el primer pedido puede tardar cerca de un minuto en responder.

---

## 📖 Descripción

**Mueblería Hermanos Jota** es una aplicación web de e-commerce desarrollada con una arquitectura separada entre **frontend** y **backend**.

El sistema permite consultar un catálogo de muebles, ver el detalle de cada producto, gestionar un carrito de compras y administrar los productos (crear, editar y eliminar). Los usuarios pueden registrarse, iniciar sesión, finalizar la compra y ver el historial de sus pedidos. La interfaz está hecha con **React** y **React Router**; el backend usa **Node.js + Express**, guarda los datos en **MongoDB Atlas** mediante **Mongoose** y protege las rutas privadas con **JWT**.

---

## 🖼️ Vista del catálogo

<p align="center">
  <img src="./client/public/img/sofa-patagonia.png" alt="Sofá Patagonia" width="31%">
  <img src="./client/public/img/mesa-comedor-pampa.png" alt="Mesa de comedor Pampa" width="31%">
  <img src="./client/public/img/biblioteca-recoleta.png" alt="Biblioteca Recoleta" width="31%">
</p>

> Las imágenes utilizadas forman parte de los recursos del propio proyecto.

---

## ✨ Funcionalidades principales

- 🛍️ Catálogo de productos leído desde MongoDB
- 🔎 Detalle de cada producto en su propia URL (`/productos/:id`)
- ➕ Alta de productos desde un formulario controlado
- ✏️ Edición de productos con los datos actuales precargados
- 🗑️ Eliminación de productos con confirmación
- 🛒 Carrito de compras: agregar, modificar cantidades, quitar y vaciar
- 🔐 Registro e inicio de sesión con JWT (la sesión se mantiene al recargar)
- 🚪 Rutas privadas (`/perfil`, `/mis-pedidos`) que redirigen a `/login` sin sesión
- 💳 Finalizar compra: crea el pedido en la API y vacía el carrito solo si salió bien
- 📦 Historial de pedidos del usuario
- 🧭 Navegación con React Router y página 404
- ⚠️ Estados de carga y mensajes de error en español
- 🔗 Integración entre frontend y backend con URL de la API centralizada

---

## 🛠️ Tecnologías utilizadas

### Frontend

- **React 19**
- **React Router DOM 7**
- **JavaScript**
- **CSS**
- Fetch API
- React Scripts (Create React App)

### Backend

- **Node.js**
- **Express.js 5**
- **MongoDB Atlas + Mongoose**
- **CORS**
- **dotenv**
- **bcrypt** (contraseñas hasheadas)
- **jsonwebtoken** (JWT)
- API REST

---

## 🏗️ Arquitectura

El proyecto está organizado en dos aplicaciones independientes:

```text
muebleria-hermanos-jota/
│
├── client/                     # Aplicación frontend en React
│   ├── public/
│   │   └── img/                # Imágenes y recursos visuales
│   ├── src/
│   │   ├── components/         # Navbar, ProductCard, ProductForm, Cart...
│   │   ├── pages/              # Una página por ruta
│   │   ├── hooks/              # useProductos
│   │   ├── services/           # productos.js: todas las llamadas a la API
│   │   ├── utils/              # formatPrice, imagenProducto
│   │   ├── App.js              # Rutas y estado del carrito
│   │   └── App.css
│   ├── .env.example
│   └── package.json
│
├── backend/                    # API REST en Node.js + Express
│   ├── config/db.js            # Conexión a MongoDB
│   ├── models/Product.js       # Esquema de Mongoose
│   ├── controllers/            # Lógica de cada endpoint
│   ├── routes/
│   ├── middlewares/            # logger, notFound, errorHandler
│   ├── scripts/                # Migración de los productos iniciales
│   ├── data/productos.js       # Datos originales (solo los usa la migración)
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

### Flujo de comunicación

```mermaid
flowchart LR
    A[Usuario] --> B[Frontend React]
    B -->|HTTP / fetch| C[API Node.js + Express]
    C -->|Mongoose| D[(MongoDB Atlas)]
    D --> C
    C -->|JSON| B
    B --> A
```

---

## 🚀 Instalación y ejecución

### Requisitos previos

- **Node.js** y **npm**
- Una base de datos en **MongoDB Atlas** (o un MongoDB local)

### 1. Clonar el repositorio

```bash
git clone https://github.com/gianellaromero/muebleria-hermanos-jota.git
cd muebleria-hermanos-jota
```

### 2. Configurar las variables de entorno

Cada carpeta tiene un `.env.example`. Hay que copiarlo como `.env` y completar los valores. Los archivos `.env` no se suben a GitHub.

**`backend/.env`**

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto de la API | `3001` |
| `MONGODB_URI` | Cadena de conexión de MongoDB Atlas (se copia desde Atlas → Connect → Drivers) | `mongodb+srv://<usuario>:<contraseña>@<cluster>/muebleriaJota` |
| `FRONTEND_URL` | Frontends habilitados por CORS (separados por coma) | `http://localhost:3000` |
| `JWT_SECRET` | Clave para firmar los tokens de login. Larga, secreta y distinta en producción | Generarla con `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | Duración de la sesión (opcional) | `7d` |

**`client/.env`**

| Variable | Descripción | Ejemplo |
|---|---|---|
| `REACT_APP_API_URL` | URL base de la API, sin `/` al final | `http://localhost:3001` |

> [!NOTE]
> Create React App solo lee las variables que empiezan con `REACT_APP_`, y las lee al iniciar: después de cambiarlas hay que reiniciar `npm start`.

#### Variables en producción

En el deploy, las mismas variables se cargan en el panel de cada plataforma (no se usan archivos `.env`):

| Plataforma | Dónde | Variable | Valor |
|---|---|---|---|
| Render (backend) | Environment → Environment Variables | `MONGODB_URI` | La cadena de conexión de Atlas |
| | | `FRONTEND_URL` | `https://muebleria-hermanos-jota-sigma.vercel.app` |
| | | `NODE_VERSION` | `22` |
| | | `JWT_SECRET` | Una clave larga y aleatoria (Render la puede generar con **Generate**) |
| Vercel (frontend) | Settings → Environment Variables | `REACT_APP_API_URL` | `https://muebleria-hermanos-jota-api-amz5.onrender.com` |

- En Render no hace falta `PORT`: la plataforma asigna el puerto sola.
- Sin `JWT_SECRET` el registro y el login responden error 500. Si se cambia, las sesiones abiertas dejan de valer y hay que volver a iniciar sesión.
- En Atlas, **Network Access** tiene que permitir `0.0.0.0/0`, porque Render no tiene una IP fija.
- Configuración de cada servicio: Render usa Root Directory `backend`, `npm install` y `npm start` (ver `render.yaml`); Vercel usa Root Directory `client` y el preset Create React App (`client/vercel.json` evita el 404 al recargar las rutas).
- Si se cambia `REACT_APP_API_URL` en Vercel, hay que hacer **Redeploy**, porque React la incluye al compilar.

### 3. Iniciar el backend

```bash
cd backend
npm install
npm run migrar:productos   # solo la primera vez: carga los productos iniciales en MongoDB
npm run dev                # o npm start
```

> [!WARNING]
> `npm run migrar:productos` borra los productos de la colección antes de cargar los iniciales.

La API queda en `http://localhost:3001` y los productos en `http://localhost:3001/api/productos`.

### 4. Iniciar el frontend

En una nueva terminal:

```bash
cd client
npm install
npm start
```

El frontend se ejecuta en `http://localhost:3000`.

> [!IMPORTANT]
> El backend debe estar activo y conectado a MongoDB para que el frontend pueda obtener los productos.

### 5. Correr los tests del frontend

```bash
cd client
npm test
```

---

## 🔗 API REST

Base: `/api/productos`

| Método | Ruta | Descripción | Respuesta OK |
|---|---|---|---|
| `GET` | `/api/productos` | Lista todos los productos | `200` |
| `GET` | `/api/productos/:id` | Devuelve un producto | `200` |
| `POST` | `/api/productos` | Crea un producto | `201` |
| `PUT` | `/api/productos/:id` | Actualiza un producto | `200` |
| `DELETE` | `/api/productos/:id` | Elimina un producto | `200` |

**Errores:** todas las respuestas de error tienen el formato `{ "error": "mensaje" }`.

| Código | Cuándo |
|---|---|
| `400` | El id no es un ObjectId válido, o faltan datos / hay datos inválidos en el body |
| `404` | El producto no existe, o la ruta no existe |
| `500` | Error interno del servidor |

### Autenticación y pedidos

| Método | Ruta | Descripción | Requiere token | Respuesta OK |
|---|---|---|---|---|
| `POST` | `/api/auth/registro` | Crea un usuario (`nombre`, `email`, `password` de 8 caracteres o más) | | `201` |
| `POST` | `/api/auth/login` | Devuelve `{ token, usuario: { id, nombre, email } }` | | `200` |
| `POST` | `/api/pedidos` | Crea un pedido del usuario logueado | ✅ | `201` |
| `GET` | `/api/pedidos/mis-pedidos` | Lista los pedidos del usuario logueado (del más nuevo al más viejo) | ✅ | `200` |

Las rutas con token se llaman con el encabezado `Authorization: Bearer <token>`. Sin token, o con un token inválido o vencido, responden `401`. Estas rutas devuelven los errores como `{ "mensaje": "..." }`; el frontend lee los dos formatos.

Body de `POST /api/pedidos` (el backend toma nombre y precio de la base de datos y calcula subtotales y total):

```json
{
  "productos": [
    { "producto": "<id del producto>", "cantidad": 2 }
  ]
}
```

### Modelo `Product`

| Campo | Tipo | Obligatorio | Valor por defecto |
|---|---|---|---|
| `nombre` | String | ✅ | — |
| `precio` | Number (≥ 0) | ✅ | — |
| `descripcion` | String | | `""` |
| `stock` | Number (≥ 0) | | `0` |
| `imagenUrl` | String | | `""` |
| `categoria` | String | | `""` |

Además, MongoDB agrega `_id`, `createdAt` y `updatedAt`. En las respuestas JSON también se incluye `id` (el mismo `_id` como texto), que es el que usa el frontend.

Ejemplo de body para `POST` o `PUT`:

```json
{
  "nombre": "Mesa Ratona Delta",
  "categoria": "Mesas",
  "descripcion": "Mesa baja de madera",
  "precio": 185000,
  "stock": 4,
  "imagenUrl": "/img/mesa-de-centro-araucaria.png"
}
```

---

## 🧭 Rutas del frontend

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/productos` | Catálogo |
| `/productos/:id` | Detalle del producto (con botones Editar y Eliminar) |
| `/carrito` | Carrito de compras y botón Finalizar compra |
| `/login` | Inicio de sesión |
| `/registro` | Registro de usuario |
| `/perfil` | Datos del usuario (privada) |
| `/mis-pedidos` | Historial de pedidos (privada) |
| `/contacto` | Formulario de contacto |
| `/admin/crear-producto` | Alta de producto |
| `/admin/editar-producto/:id` | Edición de producto |
| `*` | Página 404 |

---

## 💡 Decisiones de desarrollo

- **Separación frontend / backend:** cada aplicación tiene sus dependencias y su `.env`, lo que permite desplegarlas por separado.
- **Controllers y errores centralizados:** las rutas solo indican qué función atiende cada pedido; los errores se pasan con `next()` a un único `errorHandler` que responde siempre con el mismo formato.
- **Un solo nombre para cada campo:** el modelo de Mongoose es la referencia. El frontend usa los mismos campos (`id`, `descripcion`, `imagenUrl`, `categoria`) en todos los componentes.
- **URL de la API centralizada:** todas las llamadas leen `REACT_APP_API_URL` (`client/src/services/api.js` y `AuthContext`). Para el deploy solo hay que cambiar esa variable.
- **Sesión en un contexto:** `AuthContext` guarda el usuario y el token (también en `localStorage`, para no perder la sesión al recargar). `ProtectedRoute` espera a que se recupere la sesión antes de decidir si redirige a `/login`, y después del login se vuelve a la página que se quería ver.
- **Pedidos seguros:** el frontend solo manda id y cantidad de cada producto; el precio y el total los calcula el backend. El carrito se vacía únicamente si el pedido se creó bien, y si el token venció se cierra la sesión y se pide volver a entrar.
- **Formulario reutilizable:** `ProductForm` se usa tanto para crear como para editar.
- **Catálogo siempre actualizado:** la lista se vuelve a pedir cada vez que se entra a `/productos`, así se ven los cambios de crear, editar o eliminar.
- **CORS:** solo se aceptan pedidos de los orígenes listados en `FRONTEND_URL`.

---

## 👥 Equipo

| Integrante |
|---|
| Gianella Romero |
| Daiana Elizabeth Villagra |
| Francisco Garcia Sorrenti |
| Khiara Razzolini |
| Joaquín González |

---

## 📌 Estado del proyecto

| Etapa | Objetivo | Estado |
|---|---|---|
| Sprint 3 | Desarrollo de API backend | ✅ Completado |
| Sprint 4 | Integración Frontend / Backend | ✅ Completado |
| Sprint 5 | MongoDB, React Router y alta de productos | ✅ Completado |
| Sprint 6 | CRUD completo desde React | ✅ Completado |
| Sprint 6 | Deploy (Render + Vercel) | ✅ Completado |
| Sprint 7 | Registro, login y rutas protegidas | 🚧 En curso |
| Sprint 8 | Checkout, historial de pedidos y deploy final | 🚧 En curso |

---

## 🎓 Proyecto académico

Proyecto desarrollado con fines académicos dentro de la formación **Full Stack – Santander / ITBA**, aplicando conceptos de:

- Desarrollo web con React y React Router
- Arquitectura cliente-servidor
- APIs REST y CRUD
- Node.js y Express
- MongoDB y Mongoose
- Integración frontend-backend
- Organización de código mediante componentes

---

<div align="center">

### 🪑 Mueblería Hermanos Jota

**React · JavaScript · Node.js · Express · MongoDB**

Proyecto académico · 2026

</div>
