import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchExperiments, createExperiment } from './experimentsSlice';
import { experimentSelected } from '../../app/events';
import { MODELS } from '../../shared/api/mockApi';
import { useLoadOnMount } from '../../shared/hooks/useLoadOnMount';
import AsyncBoundary from '../../shared/components/AsyncBoundary';
import ExperimentsTable from './ExperimentsTable';

// Container: connects state/business logic to the presenter.
export default function ExperimentsContainer() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error, creating, selectedId } = useSelector((s) => s.experiments);
  const [name, setName] = useState('');
  const [modelId, setModelId] = useState(MODELS[0].id);

  useLoadOnMount(status, fetchExperiments);

  const handleSelect = (exp) => {
    dispatch(experimentSelected({ id: exp.id, modelId: exp.modelId }));
    navigate('/');
  };

  const handleCreate = (e) => {
    e.preventDefault();
    dispatch(createExperiment({ name: name || `Experiment ${items.length + 1}`, modelId, modalities: ['stations', 'satellite'] }));
    setName('');
  };

  return (
    <section>
      <h2>Experiments</h2>
      <AsyncBoundary status={status} error={error} onRetry={() => dispatch(fetchExperiments())}>
        <ExperimentsTable items={items} selectedId={selectedId} onSelect={handleSelect} />
        <form className="inline-form" onSubmit={handleCreate}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Experiment name" />
          <select value={modelId} onChange={(e) => setModelId(e.target.value)}>
            {MODELS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
          <button type="submit" disabled={creating}>{creating ? 'Running…' : 'Run new experiment'}</button>
        </form>
      </AsyncBoundary>
    </section>
  );
}
