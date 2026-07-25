import { useEffect, useState } from 'react';
import type { Alert, RawFire, AlertLog } from './services/api';
import { ApiService } from './services/api';
import DelhiImpactBanner from './components/DelhiImpactBanner';
import AgentMap from './components/AgentMap';
import TrendChart from './components/TrendChart';
import ActionHistory from './components/ActionHistory';
import { CheckCircle2, XCircle, Flame, Layers } from 'lucide-react';

export default function App() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [rawFires, setRawFires] = useState<RawFire[]>([]);
  const [logs, setLogs] = useState<AlertLog[]>([]);
  const [isHealthy, setIsHealthy] = useState(false);
  const [showRawLayer, setShowRawLayer] = useState(false);

  useEffect(() => {
    // Initial fetch
    const fetchData = async () => {
      const health = await ApiService.checkHealth();
      setIsHealthy(health);
      
      if (health) {
        const [fetchedAlerts, fetchedRaw, fetchedLogs] = await Promise.all([
          ApiService.getAlerts(),
          ApiService.getRawFires(),
          ApiService.getAlertLogs()
        ]);
        setAlerts(fetchedAlerts);
        setRawFires(fetchedRaw);
        setLogs(fetchedLogs);
      }
    };
    
    fetchData();
  }, []);

  const delhiImpactActive = alerts.some(a => a.blowing_towards_delhi);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <DelhiImpactBanner isVisible={delhiImpactActive} />
      
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 p-4 px-6 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent flex items-center gap-2">
            <Flame className="text-orange-500" /> Stubble Burning Agent
          </h1>
          <p className="text-slate-400 text-sm mt-1">Autonomous Crop Residue Monitoring & Alerting System</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border ${isHealthy ? 'bg-green-900/20 text-green-400 border-green-800/50' : 'bg-red-900/20 text-red-400 border-red-800/50'}`}>
            {isHealthy ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
            {isHealthy ? 'Backend Connected' : 'Backend Offline'}
          </div>
        </div>
      </header>

      {/* Main Dashboard Grid */}
      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1600px] mx-auto w-full">
        
        {/* Left Column: Map & Table */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex justify-between items-end">
            <h2 className="text-xl font-semibold text-slate-100">Live Satellite Intelligence</h2>
            <button 
              onClick={() => setShowRawLayer(!showRawLayer)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm transition-colors ${showRawLayer ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
            >
              <Layers size={16} /> Toggle Raw FIRMS Layer
            </button>
          </div>
          
          <div className="h-[500px]">
            <AgentMap alerts={alerts} rawFires={rawFires} showRaw={showRawLayer} />
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-700 p-4">
            <h3 className="text-slate-100 font-semibold mb-4">District Severity Index</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-800 text-slate-200">
                  <tr>
                    <th className="p-3 rounded-tl-lg">District</th>
                    <th className="p-3">Detections</th>
                    <th className="p-3">Avg FRP (MW)</th>
                    <th className="p-3">Wind</th>
                    <th className="p-3 rounded-tr-lg">Delhi Impact Risk</th>
                  </tr>
                </thead>
                <tbody>
                  {alerts.map((alert, i) => (
                    <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/50 transition-colors">
                      <td className="p-3 font-medium text-slate-100">{alert.district}</td>
                      <td className="p-3"><span className="bg-orange-900/30 text-orange-400 px-2 py-1 rounded">{alert.detection_count}</span></td>
                      <td className="p-3">{alert.avg_frp.toFixed(1)}</td>
                      <td className="p-3">{alert.wind_speed_kmh} km/h {alert.wind_direction}</td>
                      <td className="p-3">
                        {alert.blowing_towards_delhi 
                          ? <span className="text-red-400 font-bold">High</span> 
                          : <span className="text-slate-500">Low</span>}
                      </td>
                    </tr>
                  ))}
                  {alerts.length === 0 && (
                    <tr><td colSpan={5} className="p-6 text-center text-slate-500">No active alerts.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Agent History & Trends */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
            <h3 className="text-slate-100 font-semibold mb-2">How It Works</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              1. 📡 <b>Ingestion:</b> Fetches NASA FIRMS/VIIRS thermal data.<br/>
              2. 🗺️ <b>Geofencing:</b> Maps raw coordinates to specific districts.<br/>
              3. 💨 <b>Prediction:</b> Combines high FRP with live wind vectors to predict smoke trajectories towards Delhi.<br/>
              4. 🤖 <b>Agentic Action:</b> n8n triggers Groq LLM to generate farmer advisories, which are automatically dispatched via Twilio WhatsApp.
            </p>
          </div>
          
          <div className="flex-1 min-h-[400px]">
            <ActionHistory logs={logs} />
          </div>
          
          <div>
            <TrendChart logs={logs} />
          </div>
        </div>
      </main>
    </div>
  );
}
