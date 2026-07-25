import type { AlertLog } from '../services/api';
import { MessageSquare, ShieldAlert } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface Props {
  logs: AlertLog[];
}

export default function ActionHistory({ logs }: Props) {
  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-4 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4 border-b border-slate-700 pb-3">
        <MessageSquare className="text-green-500 h-5 w-5" />
        <h3 className="text-slate-100 font-semibold text-lg">Autonomous Alerts Sent (WhatsApp)</h3>
      </div>
      
      <div className="overflow-y-auto flex-1 pr-2 space-y-4">
        {logs.length === 0 ? (
          <p className="text-slate-500 text-sm italic">No automated alerts sent yet.</p>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="bg-slate-800 rounded-lg p-3 border-l-4 border-green-500 shadow-md">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-bold text-slate-200">{log.district}, {log.state}</span>
                <span className="text-xs text-slate-400">
                  {log.created_at ? formatDistanceToNow(new Date(log.created_at), { addSuffix: true }) : 'Recently'}
                </span>
              </div>
              <p className="text-sm text-slate-300 italic mb-2">
                "{log.farmer_advisory.substring(0, 100)}..."
              </p>
              <div className="flex gap-2 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1 bg-slate-900 px-2 py-1 rounded">
                  🔥 {log.detection_count} Detections
                </span>
                {log.blowing_towards_delhi && (
                  <span className="flex items-center gap-1 bg-red-900/30 text-red-400 px-2 py-1 rounded">
                    <ShieldAlert size={12} /> Delhi Impact Warning
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
