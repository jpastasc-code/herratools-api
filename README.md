# 🔧 HerraTools API

> Mini proyecto de aprendizaje — Marketplace de alquiler de herramientas y equipos
> Desarrollado como proyecto formativo previo a **RentaMaq** (plataforma de maquinaria pesada)

---

## 1. Descripción General

**HerraTools** es una API REST que simula el núcleo de un marketplace de alquiler de herramientas y equipos de construcción. La plataforma conecta a propietarios de herramientas (arrendadores) con personas que las necesitan temporalmente (arrendatarios), facilitando el proceso de publicación, búsqueda y solicitud de alquiler.

Este proyecto es un mini proyecto de aprendizaje de 4 semanas, diseñado para dominar las tecnologías y patrones de arquitectura que se utilizarán en **RentaMaq**: una plataforma de maquinaria pesada a escala real. Cada módulo construido en HerraTools tiene su equivalente directo en el proyecto grande.

**Stack tecnológico:**

| Capa | Tecnología |
|------|-----------|
| Backend | Node.js + Express |
| Base de datos | PostgreSQL (Supabase) |
| Autenticación | JWT + bcryptjs |
| Almacenamiento | Supabase Storage |
| Deploy API | Railway |
| Deploy Frontend | Vercel |

---

## 2. Problema que Resuelve

En Colombia, miles de propietarios de herramientas y equipos de construcción gestionan sus alquileres de forma completamente informal: grupos de WhatsApp, publicaciones en Facebook, voz a voz o llamadas directas. Esto genera fricciones significativas para ambas partes:

**Para el dueño del equipo:**
- Alcance limitado a su red de contactos
- Sin historial ni reputación digital
- Proceso de negociación manual y lento
- Equipos subutilizados gran parte del tiempo

**Para quien necesita el equipo:**
- Difícil encontrar lo que necesita rápidamente
- No puede comparar precios ni disponibilidad
- Sin forma de verificar el estado real del equipo
- Proceso ineficiente que consume tiempo valioso

HerraTools propone un canal digital centralizado que reemplaza estos métodos informales con un sistema estructurado de publicación, búsqueda y solicitud de alquiler.

---

## 3. Objetivos

### Objetivo General

Construir en 4 semanas una API REST funcional que implemente el flujo completo de un marketplace de alquiler, dominando autenticación, CRUD, relaciones de base de datos, flujos de estado y deploy en producción.

### Objetivos Específicos (SMART)

| # | Objetivo | Medición | Tiempo |
|---|----------|----------|--------|
| OE-01 | Implementar autenticación completa con JWT: registro, login y middleware de rutas protegidas |  Endpoints /register y /login funcionando con tokens válidos | Semana 1 |
| OE-02 | Construir el módulo de publicaciones con subida de imágenes a Supabase Storage |  CRUD completo de herramientas con al menos 1 imagen por publicación | Semana 2 |
| OE-03 | Desarrollar el flujo de solicitudes con gestión de estados (pendiente → aceptado → rechazado) |  Flujo completo probado en Postman con los 3 estados | Semana 3 |
| OE-04 | Implementar sistema de calificaciones y hacer deploy funcional en Railway |  API pública con URL accesible y reviews bidireccionales operativos | Semana 4 |

---

## 4. Alcance Funcional — Lo que SÍ se Construye

### Módulo 1 — Autenticación (Semana 1)
- Registro de usuario con nombre, email, contraseña y rol (arrendador / arrendatario)
- Login con generación de JWT (expiración 24h)
- Middleware de verificación de token para rutas protegidas
- Encriptación de contraseñas con bcryptjs (salt rounds: 10)
- Endpoint de perfil propio (`GET /api/users/me`)

### Módulo 2 — Publicaciones de Herramientas (Semana 2)
- CRUD completo de herramientas (crear, leer, actualizar, eliminar)
- Subida de imágenes a Supabase Storage
- Campos: nombre, descripción, precio por hora/día/semana, categoría, incluye operador, disponibilidad
- Búsqueda por nombre y filtro por categoría
- Solo el arrendador puede crear/editar/eliminar sus propias publicaciones

### Módulo 3 — Solicitudes de Alquiler (Semana 3)
- Arrendatario envía solicitud especificando fechas y descripción del trabajo
- Arrendador recibe solicitudes y puede aceptar o rechazar
- Gestión de estados: `pendiente` → `aceptado` / `rechazado`
- Validación de disponibilidad (no permitir solicitudes en fechas ocupadas)
- Historial de solicitudes para ambos roles

### Módulo 4 — Calificaciones y Deploy (Semana 4)
- Sistema de reviews bidireccional (arrendador califica arrendatario y viceversa)
- Calificación de 1 a 5 estrellas con comentario opcional
- Cálculo de promedio de calificaciones por usuario
- Solo se puede calificar después de una renta completada
- Deploy del API en Railway con variables de entorno configuradas
- URL pública funcional y documentada en este README

---

## 5. No-Scope — Lo que Explícitamente NO se Construye

Los siguientes elementos están fuera del alcance de este mini proyecto. Son funcionalidades planeadas para **RentaMaq**, no para HerraTools:

| Funcionalidad | Razón de exclusión |
|---------------|-------------------|
| Pasarela de pagos real (Wompi, PayU) | Complejidad de integración bancaria fuera del alcance formativo |
| Chat en tiempo real (Socket.io) | Requiere infraestructura adicional (WebSockets) |
| Geolocalización y mapas | Dependencia de APIs externas (Google Maps) — Semana 5+ |
| Panel de administración | Interfaz gráfica no es el foco de este backend |
| Notificaciones por email/SMS | Integración con servicios externos (SendGrid, Twilio) |
| Aplicación móvil nativa | Scope exclusivo de RentaMaq |
| Recuperación de contraseña por email | Requiere servicio de correo transaccional |
| Verificación de identidad (cédula) | Proceso KYC fuera del alcance formativo |
| Sistema de reportes y analíticas | Dashboard de métricas — proyecto grande |
| Múltiples idiomas (i18n) | No requerido para el mercado objetivo inicial |

---

## 6. Restricciones

### Tiempo
- Duración total: **4 semanas** (1 módulo por semana)
- Dedicación estimada: 2 a 3 horas diarias
- Fecha de inicio: Mayo 2025
- Fecha de entrega del MVP: Junio 2025

### Equipo
- **1 desarrollador** (proyecto individual de aprendizaje)
- Sin equipo de QA — las pruebas se realizan manualmente con Postman
- Sin diseñador — el proyecto es exclusivamente backend (API REST)

### Presupuesto
- **$0 COP** — todos los servicios utilizados son gratuitos en su plan free:
  - Supabase Free Tier (500 MB base de datos, 1 GB storage)
  - Railway Free Tier (deploy del API)
  - GitHub Free (repositorio público)

### Stack (no negociable para este proyecto)
- Lenguaje: **JavaScript** (Node.js) — sin TypeScript para reducir curva de aprendizaje
- Base de datos: **Supabase / PostgreSQL** — definida antes de iniciar
- Sin frameworks adicionales (no NestJS, no Fastify) — Express puro para aprender los fundamentos

---

## 7. Stakeholders

| Rol | Persona | Interés en el proyecto |
|-----|---------|----------------------|
| **Desarrollador / Estudiante** | Juan Andrés | Aprender el stack completo para construir RentaMaq |
| **Tutor técnico** | Claude (Anthropic) | Guiar el aprendizaje semana a semana con retroalimentación |
| **Usuario arrendador** (ficticio) | Propietario de herramientas | Publicar equipos y recibir solicitudes de alquiler |
| **Usuario arrendatario** (ficticio) | Contratista o particular | Encontrar y solicitar herramientas disponibles |
| **Proyecto sucesor** | RentaMaq | Recibe el conocimiento acumulado de HerraTools para escalar |

---

## 8. Criterios de Aceptación del MVP

El MVP de HerraTools se considera exitoso cuando se cumplen **todos** los siguientes criterios:

### Autenticación 
- [ ] Un usuario puede registrarse con email y contraseña
- [ ] Un usuario puede iniciar sesión y recibir un JWT válido
- [ ] Las rutas protegidas devuelven 401 si no se envía token
- [ ] Las rutas protegidas devuelven 401 si el token está expirado

### Publicaciones 
- [ ] Un arrendador puede publicar una herramienta con al menos 1 imagen
- [ ] Cualquier usuario puede ver la lista de herramientas disponibles
- [ ] Se puede filtrar por categoría y buscar por nombre
- [ ] Solo el dueño puede editar o eliminar su publicación

### Solicitudes 
- [ ] Un arrendatario puede solicitar una herramienta indicando fechas
- [ ] El arrendador puede aceptar o rechazar la solicitud
- [ ] El sistema no permite solicitudes en fechas ya ocupadas
- [ ] Ambos usuarios pueden ver el historial de sus solicitudes

### Calificaciones 
- [ ] Después de una renta completada, ambas partes pueden calificarse
- [ ] El perfil de cada usuario muestra su promedio de calificaciones
- [ ] No se puede calificar si la renta no está completada

### Deploy 
- [ ] La API está desplegada en Railway con URL pública funcional
- [ ] Todos los endpoints funcionan en producción igual que en local
- [ ] Las variables de entorno están configuradas en Railway (no en código)

---

## Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/herratools-api.git
cd herratools-api

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Supabase

# Iniciar en modo desarrollo
npm run dev
```

## Endpoints documentados

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/auth/register` | ❌ | Registrar nuevo usuario |
| POST | `/api/auth/login` | ❌ | Iniciar sesión |
| GET | `/api/users/me` | ✅ | Ver perfil propio |
| GET | `/api/herramientas` | ❌ | Listar herramientas |
| POST | `/api/herramientas` | ✅ | Publicar herramienta |
| PUT | `/api/herramientas/:id` | ✅ | Editar herramienta |
| DELETE | `/api/herramientas/:id` | ✅ | Eliminar herramienta |
| POST | `/api/solicitudes` | ✅ | Crear solicitud |
| PATCH | `/api/solicitudes/:id` | ✅ | Aceptar o rechazar |
| POST | `/api/reviews` | ✅ | Calificar usuario |

---

## Autor

**Juan Andrés** — Estudiante de Ciencias de la Computación  
Universidad Nacional de Colombia — Sede Manizales  
Proyecto formativo previo a RentaMaq | Mayo 2025

---
