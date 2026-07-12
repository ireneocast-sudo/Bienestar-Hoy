# Vida Activa

Plataforma web para acompañar a personas sedentarias a empezar a moverse, sin
intimidación: evalúa a la persona, la clasifica en un nivel de partida seguro,
le genera un plan progresivo (nunca aumenta demasiado rápido) y la acompaña
día a día con hábitos saludables y misiones de "Bienestar Diario" gamificadas.

## Stack

| Capa | Tecnología |
|---|---|
| Backend | Java 17 + Spring Boot 3, arquitectura en capas (Controller → Service → Repository), Spring Security + JWT, JPA/Hibernate, PostgreSQL, Swagger/OpenAPI |
| Frontend | React 18 + Vite, React Router, Axios, TanStack Query, Zustand, React Hook Form, Tailwind CSS, Recharts, Framer Motion |
| Infra | Docker / docker-compose, listo para desplegar en Render o Railway |

## Estructura del repositorio

```
vida-activa/
├── backend/                 # API REST Spring Boot
│   └── src/main/java/com/vidaactiva/app/
│       ├── controller/       # Endpoints REST
│       ├── service/          # Lógica de negocio (evaluación, clasificación, plan, misiones...)
│       ├── repository/       # Acceso a datos (Spring Data JPA)
│       ├── entity/            # Entidades JPA + enums de dominio
│       ├── dto/               # Request/Response DTOs
│       ├── security/          # JWT, filtros, UserDetailsService
│       ├── config/             # Seguridad, OpenAPI, seed de datos
│       └── exception/          # Manejo global de errores
├── frontend/                 # SPA React + Vite
│   └── src/
│       ├── pages/              # Pantallas (Login, Evaluación, Dashboard, Plan, Ejercicios...)
│       ├── components/         # Componentes reutilizables (incl. animaciones SVG del muñeco)
│       ├── animation/          # Librería de "poses" para las animaciones de ejercicios
│       ├── api/                 # Clientes Axios por dominio
│       ├── context/             # Store global (Zustand) de autenticación
│       ├── hooks/                # Hooks (ej: asistente de pausas activas)
│       └── router/               # Rutas protegidas
└── docker-compose.yml         # Backend + PostgreSQL listos con un comando
```

## Cómo funciona el flujo principal

1. **Registro / login** → JWT emitido por el backend, guardado en el store de Zustand.
2. **Evaluación inicial** (formulario de 4 pasos) → el backend clasifica al usuario en un
   `NivelUsuario` (`ClasificacionService`) y genera automáticamente un plan de 4 semanas
   con progresión de minutos diarios (`PlanGeneratorService`), filtrando el catálogo de
   ejercicios para no superar el nivel del usuario.
3. **Dashboard** → muestra el árbol de progreso (gamificación), el plan de hoy y accesos
   directos a misiones.
4. **Catálogo de ejercicios** → cada ejercicio tiene una animación propia (muñeco de
   palitos en SVG, sin assets de terceros) con "Modo Aprender" (velocidad 0.5x/1x/1.5x,
   avance paso a paso), posición inicial/final, respiración, errores frecuentes, consejos,
   contraindicaciones y músculos trabajados.
5. **Bienestar diario** → misiones simples (agua, caminar, estirar, descansar la vista...)
   que otorgan "semillas de salud" y hacen crecer el árbol virtual. Sin competencia entre
   usuarios, solo superación personal.
6. **Progreso** → registro diario y gráficas (Recharts) de minutos ejercitados, agua y peso.
7. **Asistente de pausas activas** → tras un tiempo prolongado de uso de la app, sugiere
   una rutina de ~2 minutos (cuello, hombros, muñecas, vista, ponerse de pie, respirar).

## Ejecutar en local

### Opción rápida: Docker Compose (backend + PostgreSQL)

```bash
docker compose up --build
```

El backend queda disponible en `http://localhost:8080` (Swagger en
`http://localhost:8080/swagger-ui.html`).

### Opción manual

**Backend** (requiere Java 17 y Maven; usa H2 en memoria por defecto, no necesitas
instalar PostgreSQL para probar):

```bash
cd backend
mvn spring-boot:run
```

Por defecto corre con el perfil `dev` (H2 en memoria). Para usar PostgreSQL real,
exporta `SPRING_PROFILES_ACTIVE=prod` junto con las variables `DB_HOST`, `DB_NAME`,
`DB_USER`, `DB_PASSWORD` (ver `docker-compose.yml` como referencia), o levanta solo la
base de datos con `docker compose up db`.

**Frontend** (requiere Node.js 18+):

```bash
cd frontend
npm install
npm run dev
```

La app queda en `http://localhost:5173` y proxéa `/api` hacia `http://localhost:8080`
(configurado en `vite.config.js`).

## Buenas prácticas ya aplicadas

- Separación estricta por capas (Controller/Service/Repository/DTO), sin lógica de
  negocio en los controllers.
- DTOs de entrada/salida distintos de las entidades JPA (nunca se expone la entidad
  directamente).
- Validación con Bean Validation (`@Valid`, `@NotBlank`, etc.) y manejo centralizado
  de errores (`GlobalExceptionHandler`).
- Autenticación stateless con JWT, contraseñas con BCrypt.
- Perfil `dev` con H2 para arrancar sin dependencias externas; perfil `prod` con
  PostgreSQL vía variables de entorno (12-factor).
- Documentación OpenAPI/Swagger autogenerada.
- Frontend accesible: foco de teclado visible, tamaños de texto y botones grandes,
  `aria-label`/`role` en controles interactivos, modo oscuro/claro, `prefers-reduced-motion`
  respetado en las animaciones.

## Próximos pasos sugeridos (arquitectura ya preparada para crecer)

- Migrar `ddl-auto` a Flyway/Liquibase con migraciones versionadas para producción.
- Endpoint de administración para gestionar el catálogo de ejercicios sin recompilar.
- Notificaciones push / recordatorios programados (el asistente de pausas activas hoy
  vive en el cliente; se puede mover a un job de backend + WebSocket o notificaciones).
- Integración con Google Fit / Apple Health / wearables.
- Chat con IA para recomendar rutinas, y reconocimiento de postura con cámara.
- Ampliar la librería de animaciones (`frontend/src/animation/poses.js`) — el formato de
  poses está pensado para que agregar un ejercicio nuevo sea solo añadir un objeto más.

## Notas sobre el alcance de esta primera versión

Esta entrega prioriza una arquitectura completa y correcta con un flujo end-to-end
real (registro → evaluación → plan → ejercicios animados → misiones → progreso) sobre
un catálogo exhaustivo de contenido. El seed incluye ~16 ejercicios representativos de
las categorías del brief (sin equipo, silla, oficina, ojos, manos, cuello, mandíbula,
antes de dormir, bandas, mancuernas); añadir el resto del catálogo es trabajo de
contenido, no de arquitectura, y sigue exactamente el mismo patrón ya implementado.
