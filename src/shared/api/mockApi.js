// Mock REST API: imitates a server with network delay and optional errors.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let failNext = false;
export const setFailNext = (value) => { failNext = value; };

async function respond(data, ms = 700) {
  await delay(ms);
  if (failNext) {
    failNext = false;
    throw new Error('Network error: the mock server did not respond. Try again.');
  }
  return structuredClone(data);
}

export const MODELS = [
  { id: 'cnn-lstm', label: 'CNN-LSTM', noise: 0.12, bias: 0.05 },
  { id: 'transformer', label: 'Transformer', noise: 0.08, bias: 0.02 },
  { id: 'fusion', label: 'Multimodal Fusion', noise: 0.04, bias: 0.0 },
];

let experiments = [
  { id: 1, name: 'Baseline station series', modelId: 'cnn-lstm', modalities: ['stations'], rmse: 0.31, mae: 0.24, r2: 0.78, status: 'completed' },
  { id: 2, name: 'Satellite + stations', modelId: 'transformer', modalities: ['stations', 'satellite'], rmse: 0.22, mae: 0.17, r2: 0.86, status: 'completed' },
  { id: 3, name: 'Full multimodal fusion', modelId: 'fusion', modalities: ['stations', 'satellite', 'era5', 'reports'], rmse: 0.14, mae: 0.11, r2: 0.93, status: 'completed' },
];

let dataSources = [
  { id: 'stations', name: 'Weather station time series', type: 'Time series', records: '1.2M', enabled: true },
  { id: 'satellite', name: 'Satellite imagery (Sentinel-3)', type: 'Images', records: '48K', enabled: true },
  { id: 'era5', name: 'ERA5 reanalysis', type: 'Gridded', records: '640K', enabled: true },
  { id: 'reports', name: 'Climate reports (text)', type: 'Text', records: '5K', enabled: false },
];

// Deterministic pseudo-noise so charts do not jump between reloads
const pseudo = (n) => Math.sin(n * 12.9898) * 0.5;

function buildForecast(modelId) {
  const model = MODELS.find((m) => m.id === modelId) ?? MODELS[0];
  const series = [];
  for (let year = 2005; year <= 2040; year += 1) {
    const truth = 0.03 * (year - 2000) + 0.25 * Math.sin((year - 2000) / 3);
    series.push({
      year,
      observed: year <= 2025 ? +(truth + pseudo(year) * 0.05).toFixed(3) : null,
      predicted: +(truth + model.bias + pseudo(year * 3) * model.noise).toFixed(3),
    });
  }
  return series;
}

export const api = {
  getExperiments: () => respond(experiments),
  createExperiment: async ({ name, modelId, modalities }) => {
    const created = {
      id: experiments.length + 1,
      name,
      modelId,
      modalities,
      rmse: +(0.4 - modalities.length * 0.07).toFixed(2),
      mae: +(0.3 - modalities.length * 0.05).toFixed(2),
      r2: +(0.7 + modalities.length * 0.05).toFixed(2),
      status: 'completed',
    };
    const result = await respond(created, 1000);
    experiments = [...experiments, created];
    return result;
  },
  getForecast: async (modelId) => {
    const series = buildForecast(modelId);
    const best = experiments.filter((e) => e.modelId === modelId).at(-1);
    return respond({ modelId, series, metrics: best ? { rmse: best.rmse, mae: best.mae, r2: best.r2 } : null }, 800);
  },
  getDataSources: () => respond(dataSources),
  toggleDataSource: async (id) => {
    dataSources = dataSources.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    return respond(dataSources.find((s) => s.id === id), 300);
  },
};
