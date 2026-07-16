# Prueba Práctica Aplicaciones Web
- Jairo Angulo  
## Tecnologías utilizadas

### Backend
- Node.js + Express.js
- CORS para habilitar peticiones cross-origin

### Frontend
- React + TypeScript (Vite)
- Axios para consumo de API REST
- Hooks personalizados (useState, useEffect, custom hook useCursos)

## Estructura del proyecto

```
prueba-aplicaciones-web/
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   └── README.md
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── CursoCard.tsx
    │   │   ├── CursoList.tsx
    │   │   └── CursoForm.tsx
    │   ├── hooks/
    │   │   └── useCursos.ts
    │   ├── services/
    │   │   └── cursoService.ts
    │   ├── types/
    │   │   └── Curso.ts
    │   ├── App.tsx
    │   └── main.tsx
    └── package.json
```

## Comandos de instalación

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Comandos de ejecución

### Backend (puerto 3001)
```bash
cd backend
npm run dev
```

### Frontend (puerto 5173)
```bash
cd frontend
npm run dev
```

## Endpoints implementados

| Método | Endpoint | Descripción | Código de respuesta |
|--------|----------|-------------|-------------------|
| GET | /api/cursos | Listar todos los cursos | 200 OK |
| POST | /api/cursos | Registrar un nuevo curso | 201 Created |
| DELETE | /api/cursos/:id | Eliminar un curso por ID | 204 No Content |
| GET | /api/cursos/:id | Consultar un curso específico | 200 OK / 404 Not Found |

## Entidad Curso

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|-------------|-------------|
| id | number | Sí | Identificador único del curso |
| nombre | string | Sí | Nombre del curso |
| docente | string | Sí | Nombre del docente responsable |
| nivel | string | Sí | Básico, Intermedio o Avanzado |
| creditos | number | Sí | Número de créditos del curso |



## Verificación de funcionamiento

### 1. Backend - API REST funcional
El servidor responde con JSON en el endpoint GET /api/cursos:
![API JSON](images/backendJsonAPI.png)

### 2. Frontend - Página principal con cursos
La interfaz carga y muestra los cursos existentes al iniciar:
![Página principal](images/paginaprincipal.png)

### 3. Frontend - Registro de curso nuevo
Formulario para crear un curso y respuesta exitosa del backend (201 Created):
![Curso registrado](images/imagenPost.png)

### 4. Frontend - Eliminación de curso
El curso se elimina correctamente y la lista se actualiza automáticamente:
![Curso eliminado](images/Cursoeliminado.png)
