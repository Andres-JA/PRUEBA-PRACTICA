import { useCursos } from './hooks/useCursos';
import CursoList from './components/CursoList';
import CursoForm from './components/CursoForm';
import './App.css';

function App() {
  const { cursos, loading, error, addCurso, removeCurso } = useCursos();

  return (
    <div className="app">
      <h1>Gestión de Cursos</h1>
      <CursoForm onAdd={addCurso} />
      {loading && <p className="loading">Cargando cursos...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && <CursoList cursos={cursos} onDelete={removeCurso} />}
    </div>
  );
}

export default App;
