import { MODELS } from '../../shared/api/mockApi';

// Presenter: only renders props, contains no business logic.
export default function ExperimentsTable({ items, selectedId, onSelect }) {
  const label = (id) => MODELS.find((m) => m.id === id)?.label ?? id;
  return (
    <table>
      <thead>
        <tr><th>Experiment</th><th>Model</th><th>Modalities</th><th>RMSE</th><th>MAE</th><th>R²</th><th></th></tr>
      </thead>
      <tbody>
        {items.map((e) => (
          <tr key={e.id} className={e.id === selectedId ? 'selected' : ''}>
            <td>{e.name}</td>
            <td>{label(e.modelId)}</td>
            <td>{e.modalities.join(', ')}</td>
            <td>{e.rmse}</td><td>{e.mae}</td><td>{e.r2}</td>
            <td><button onClick={() => onSelect(e)}>View forecast</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
