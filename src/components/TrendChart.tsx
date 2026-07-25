import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { AlertLog } from '../services/api';

interface Props {
  logs: AlertLog[];
}

export default function TrendChart({ logs }: Props) {
  // Process logs into a simple trend array for the chart
  // Grouping by date/district for simplicity
  const data = logs.slice(0, 10).map((log) => ({
    name: log.district,
    detections: log.detection_count,
    frp: log.avg_frp
  }));

  if (data.length === 0) {
    return (
      <div className="h-64 w-full flex items-center justify-center bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-500">No trend data available.</p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full bg-slate-900 rounded-xl border border-slate-700 p-4">
      <h3 className="text-slate-300 font-semibold mb-4">Detection Count by District (Recent)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip cursor={{ fill: '#334155' }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', color: '#fff' }} />
          <Bar dataKey="detections" fill="#f97316" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
