import type { Curso } from '../types/Curso';

interface Props {
  curso:Curso;
  onDelete: (id: number) => void;
}

const CursoCard = ({ curso, onDelete }: Props) => {
  return (
    <div className="curso-card">
      <h3>{curso.nombre}</h3>
      <p><strong>Docente:</strong> {curso.docente}</p>
      <p><strong>Nivel:</strong> {curso.nivel}</p>
      <p><strong>Créditos:</strong> {curso.creditos}</p>
      <button onClick={() => onDelete(curso.id)}>Eliminar</button>
    </div>
  );
};

export default CursoCard;
