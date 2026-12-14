export default function DataSourceList({ items, onToggle }) {
  return (
    <ul className="sources">
      {items.map((s) => (
        <li key={s.id}>
          <div>
            <strong>{s.name}</strong>
            <span className="muted">{s.type}, {s.records} records</span>
          </div>
          <label>
            <input type="checkbox" checked={s.enabled} onChange={() => onToggle(s.id)} />
            {s.enabled ? 'Used in models' : 'Not used'}
          </label>
        </li>
      ))}
    </ul>
  );
}
