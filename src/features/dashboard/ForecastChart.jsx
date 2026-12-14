import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ReferenceLine } from 'recharts';

// Presenter: draws the chart from props.
export default function ForecastChart({ series }) {
  return (
    <div className="chart">
      <ResponsiveContainer width="100%" height={340}>
        <LineChart data={series} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#d7e0de" strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis unit="°C" />
          <Tooltip />
          <Legend />
          <ReferenceLine x={2025} stroke="#8a9a96" strokeDasharray="4 4" label="today" />
          <Line type="monotone" dataKey="observed" name="Observed anomaly" stroke="#12303a" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="predicted" name="Model prediction" stroke="#d9822b" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
