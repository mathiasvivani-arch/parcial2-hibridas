# Parcial 2 – Aplicaciones Híbridas (MERN)

Aplicación full stack sobre **fútbol**: ligas, clubes y jugadores.
El público puede ver los jugadores de cada liga (con filtro por posición); los usuarios registrados pueden
administrar (alta, edición y baja) clubes y jugadores.

## Sitio publicado

| Parte | Dónde | Link |
|-------|-------|------|
| Frontend (React) | Vercel | https://parcial2-hibridas.vercel.app |
| Backend (API REST) | Render | https://parcial2-hibridas.onrender.com/api/clubes |
| Base de datos | MongoDB Atlas | — |

El plan gratuito de Render apaga el servidor tras un rato sin uso: la primera carga puede tardar alrededor de un minuto.

## Páginas del frontend

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/` | público | Listado de ligas |
| `/liga/:slug` | público | Jugadores de la liga, con filtro por posición |
| `/clubes` | público | Todos los clubes, con filtro por liga |
| `/login` · `/registro` | público | Inicio de sesión y registro |
| `/admin` | **requiere login** | ABM de jugadores y clubes |

## Tecnologías

- **Backend:** Node.js, Express 5, MongoDB (driver oficial), JWT (`jsonwebtoken`), `bcryptjs`, `cors`.
- **Frontend:** React 18 (componentes funcionales + hooks), React Router, Context API, Vite.

## Estructura

```
backend/
  app.js            # servidor Express
  config/           # conexión a MongoDB y listado de ligas
  routes/           # rutas (auth, ligas, clubes, jugadores)
  controllers/      # validación de requests y respuestas HTTP
  services/         # acceso a la base de datos
  middleware/       # verificación del JWT
  models/           # validaciones de esquema (usuario)
  seed.js           # carga datos de ejemplo
frontend/src/
  components/       # Navbar, formularios, cards, ProtectedRoute
  pages/            # Home, Liga, Clubes, Login, Register, Admin, NotFound
  context/          # AuthContext (sesión y token)
  services/         # llamadas a la API (separadas de las vistas)
  utils/            # validaciones del frontend
img/                # imágenes servidas por el backend en /img
```

## Cómo levantar el proyecto

Requisitos: Node.js 22.9+ y una base MongoDB (local o Atlas).

### 1. Backend

```bash
cd backend
npm install
```

Crear `backend/.env` (se entrega aparte):

```
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/
JWT_SECRET=un_secreto_largo
PORT=3333
```

```bash
npm run seed    # opcional: BORRA y vuelve a cargar clubes y jugadores de ejemplo
npm start       # http://localhost:3333
```

### 2. Frontend

```bash
cd frontend
npm install
```

Crear `frontend/.env` (ver `.env.example`):

```
VITE_API_URL=http://localhost:3333
```

```bash
npm run dev     # http://localhost:5173
```

## API REST

| Método | Ruta | Acceso | Descripción |
|-------:|------|--------|-------------|
| POST | `/api/auth/register` | público | Registro (contraseña encriptada con bcrypt) |
| POST | `/api/auth/login` | público | Login, devuelve usuario y token JWT |
| GET | `/api/ligas` | público | Listado de ligas |
| GET | `/api/clubes` · `/api/clubes/:id` · `/api/clubes/:id/jugadores` | público | Consulta de clubes |
| POST · PUT · DELETE | `/api/clubes` · `/api/clubes/:id` | **JWT** | Alta, edición y baja de clubes |
| GET | `/api/jugadores?liga=&posicion=` · `/api/jugadores/:id` | público | Consulta de jugadores |
| POST · PATCH · DELETE | `/api/jugadores` · `/api/jugadores/:id` | **JWT** | Alta, edición y baja de jugadores |

Las rutas protegidas requieren el header `Authorization: Bearer <token>`.

## Entidades (MongoDB)

- **usuarios:** `nombre`, `email` (único), `password` (hash).
- **clubes:** `nombre`, `pais`, `liga`, `imagen`, `descripcion`.
- **jugadores:** `nombre`, `pais`, `posicion`, `imagen`, `link`, `clubId` (referencia a club), `liga`.

## Validaciones

- **Backend:** campos obligatorios, tipos, formato de email, largo de contraseña, URLs de imagen/link, ids válidos y
  existencia del club referenciado.
- **Frontend:** las mismas reglas antes de enviar cada formulario, mostrando el error debajo de cada campo.
