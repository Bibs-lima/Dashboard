import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { CasaContext } from '../context/CasaContext';

export default function ComodoDetalhado() {
  const { id } = useParams();
  const { state, dispatch } = useContext(CasaContext);

  const comodo = state.residencia?.[id];
  if (!comodo) return <p>Carregando...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{comodo.nome}</h1>
      <div className="grid gap-4">
        {comodo.dispositivos.map((d) => (
          <div key={d.id} className="border p-4 rounded bg-white shadow">
            <h2 className="text-lg font-semibold">{d.nome}</h2>
            <p>Tipo: {d.tipo}</p>
            <p>Status: {d.estado.ligado ? 'Ligado' : 'Desligado'}</p>
            <p>Consumo: {d.estado.consumoWatts}W</p>
            <button
              className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
              onClick={() =>
                dispatch({
                  type: 'TOGGLE_DISPOSITIVO',
                  payload: { comodoId: id, dispositivoId: d.id }
                })
              }
            >
              {d.estado.ligado ? 'Desligar' : 'Ligar'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
