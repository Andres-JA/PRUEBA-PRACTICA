import { useState, useEffect } from 'react';
import type { Curso } from '../types/Curso';
import { getCursos, createCurso, deleteCurso } from '../services/cursoService';

export const useCursos = () => {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCursos = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCursos();
      setCursos(data);
    } catch (err) {
      setError('Error al cargar los cursos. Verifique que el backend esté ejecutándose.');
    } finally {
      setLoading(false);
    }
  };

  const addCurso = async (curso: Omit<Curso, 'id'>) => {
    try {
      setError(null);
      const nuevoCurso = await createCurso(curso);
      setCursos(prev => [...prev, nuevoCurso]);
    } catch (err) {
      setError('Error al crear el curso.');
      throw err;
    }
  };

  const removeCurso = async (id: number) => {
    try {
      setError(null);
      await deleteCurso(id);
      setCursos(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      setError('Error al eliminar el curso.');
      throw err;
    }
  };

  useEffect(() => {
    fetchCursos();
  }, []);

  return { cursos, loading, error, addCurso, removeCurso };
};
