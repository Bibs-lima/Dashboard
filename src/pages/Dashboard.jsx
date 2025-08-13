import { useContext } from 'react';
import { CasaContext } from '../context/CasaContext';

export default function Dashboard() {
  const { state } = useContext(CasaContext);

  if (!state.residencia) return <p>Carregando...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard da Casa</h1>
      <div className="grid gap-4">
        {Object.entries(state.residencia).map(([id, comodo]) => (
          <div key={id} className="border p-4 rounded bg-gray-50">
            <h2 className="text-xl font-semibold">{comodo.nome}</h2>
            <p>{comodo.dispositivos.length} dispositivos</p>
          </div>
        ))}
      </div>
    </div>
  );
}
