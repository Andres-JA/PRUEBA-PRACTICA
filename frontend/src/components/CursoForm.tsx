import { useState } from 'react';

interface Props {
  onAdd: (curso: { nombre: string; docente: string; nivel: string; creditos: number }) => Promise<void>;
}

const CursoForm = ({ onAdd }: Props) => {
  const [nombre, setNombre] = useState('');
  const [docente, setDocente] = useState('');
  const [nivel, setNivel] = useState('Básico');
  const [creditos, setCreditos] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onAdd({ nombre, docente, nivel, creditos });
      setNombre('');
      setDocente('');
      setNivel('Básico');
      setCreditos(0);
    } catch {
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="curso-form" onSubmit={handleSubmit}>
      <h2>Registrar Curso</h2>
      <input
        type="text"
        placeholder="Nombre del curso"
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Nombre del docente"
        value={docente}
        onChange={e => setDocente(e.target.value)}
        required
      />
      <select value={nivel} onChange={e => setNivel(e.target.value)} required>
        <option value="Básico">Básico</option>
        <option value="Intermedio">Intermedio</option>
        <option value="Avanzado">Avanzado</option>
      </select>
      <input
        type="number"
        placeholder="Créditos"
        value={creditos}
        onChange={e => setCreditos(Number(e.target.value))}
        min={1}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Registrando...' : 'Registrar'}
      </button>
    </form>
  );
};

export default CursoForm;
