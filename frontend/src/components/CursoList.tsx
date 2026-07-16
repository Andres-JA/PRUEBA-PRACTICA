import type { Curso } from '../types/Curso';
import CursoCard from './CursoCard';

interface Props {
  cursos: Curso[];
  onDelete: (id: number) => void;
}

const CursoList = ({ cursos, onDelete }: Props) => {
  if (cursos.length === 0) {
    return <p className="no-cursos">No hay cursos registrados.</p>;
  }

  return (
    <div className="curso-list">
      {cursos.map(curso => (
        <CursoCard key={curso.id} curso={curso} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default CursoList;
