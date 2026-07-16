const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let cursos = [
  { id: 1, nombre: 'Aplicaciones Web', docente: 'Dr. Jaime Sayago-Heredia', nivel: 'Avanzado', creditos: 5 },
  { id: 2, nombre: 'Estructuras de Datos', docente: 'Dr. Carlos Paz', nivel: 'Intermedio', creditos: 4 },
  { id: 3, nombre: 'Base de Datos', docente: 'Ing. Maria Lopez', nivel: 'Básico', creditos: 3 },
];
let nextId = 4;

// GET /api/cursos - Listar todos los cursos
app.get('/api/cursos', (req, res) => {
  res.status(200).json(cursos);
});

// GET /api/cursos/:id - Consultar un curso específico
app.get('/api/cursos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const curso = cursos.find(c => c.id === id);
  if (!curso) {
    return res.status(404).json({ error: 'Curso no encontrado' });
  }
  res.status(200).json(curso);
});

// POST /api/cursos - Registrar un nuevo curso
app.post('/api/cursos', (req, res) => {
  const { nombre, docente, nivel, creditos } = req.body;
  if (!nombre || !docente || !nivel || creditos === undefined) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }
  const nuevoCurso = { id: nextId++, nombre, docente, nivel, creditos };
  cursos.push(nuevoCurso);
  res.status(201).json(nuevoCurso);
});

// DELETE /api/cursos/:id - Eliminar un curso
app.delete('/api/cursos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = cursos.findIndex(c => c.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Curso no encontrado' });
  }
  cursos.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend corriendo en http://localhost:${PORT}`);
});
