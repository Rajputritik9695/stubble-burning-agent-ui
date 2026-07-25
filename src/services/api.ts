const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export interface Alert {
  state: string;
  district: string;
  detection_count: number;
  avg_frp: number;
  high_confidence_count: number;
  wind_direction: string;
  wind_speed_kmh: number;
  blowing_towards_delhi: boolean;
}

export interface RawFire {
  lat: number;
  lon: number;
  bright_ti4: number;
  scan: number;
  track: number;
  acq_date: string;
  acq_time: string;
  satellite: string;
  instrument: string;
  confidence: string;
  version: string;
  bright_ti5: number;
  frp: number;
  daynight: string;
}

export interface AlertLog {
  id?: number;
  district: string;
  state: string;
  detection_count: number;
  avg_frp: number;
  high_confidence_count: number;
  farmer_advisory: string;
  authority_summary: string;
  avg_lat: number;
  avg_lon: number;
  wind_direction: string;
  wind_speed_kmh: number;
  blowing_towards_delhi: boolean;
  created_at?: string;
}

// --- DEMO DATA FOR PORTFOLIO ---
const DEMO_ALERTS: Alert[] = [
  { state: "Punjab", district: "Sangrur", detection_count: 42, avg_frp: 28.4, high_confidence_count: 31, wind_direction: "SE", wind_speed_kmh: 18.5, blowing_towards_delhi: true },
  { state: "Punjab", district: "Patiala", detection_count: 18, avg_frp: 14.2, high_confidence_count: 12, wind_direction: "S", wind_speed_kmh: 12.0, blowing_towards_delhi: true },
  { state: "Punjab", district: "Bathinda", detection_count: 56, avg_frp: 35.1, high_confidence_count: 45, wind_direction: "W", wind_speed_kmh: 8.4, blowing_towards_delhi: false },
  { state: "Punjab", district: "Ludhiana", detection_count: 22, avg_frp: 19.8, high_confidence_count: 15, wind_direction: "NW", wind_speed_kmh: 15.2, blowing_towards_delhi: false }
];

const DEMO_RAW_FIRES: RawFire[] = [
  { lat: 30.2458, lon: 75.8421, bright_ti4: 310, scan: 1, track: 1, acq_date: "2023-11-01", acq_time: "1200", satellite: "Aqua", instrument: "MODIS", confidence: "95", version: "1", bright_ti5: 290, frp: 25.4, daynight: "D" },
  { lat: 30.2500, lon: 75.8500, bright_ti4: 315, scan: 1, track: 1, acq_date: "2023-11-01", acq_time: "1205", satellite: "Aqua", instrument: "MODIS", confidence: "100", version: "1", bright_ti5: 295, frp: 30.1, daynight: "D" },
  { lat: 30.3398, lon: 76.3869, bright_ti4: 305, scan: 1, track: 1, acq_date: "2023-11-01", acq_time: "1210", satellite: "Aqua", instrument: "MODIS", confidence: "85", version: "1", bright_ti5: 285, frp: 15.2, daynight: "D" },
  { lat: 30.2110, lon: 74.9455, bright_ti4: 320, scan: 1, track: 1, acq_date: "2023-11-01", acq_time: "1215", satellite: "Aqua", instrument: "MODIS", confidence: "100", version: "1", bright_ti5: 300, frp: 40.5, daynight: "D" }
];

const DEMO_ALERT_LOGS: AlertLog[] = [
  { district: "Sangrur", state: "Punjab", detection_count: 42, avg_frp: 28.4, high_confidence_count: 31, farmer_advisory: "High thermal anomalies detected. Please avoid setting crop residue on fire; utilize the Happy Seeder machines subsidized by the state.", authority_summary: "42 detections in Sangrur.", avg_lat: 30.2458, avg_lon: 75.8421, wind_direction: "SE", wind_speed_kmh: 18.5, blowing_towards_delhi: true, created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { district: "Bathinda", state: "Punjab", detection_count: 56, avg_frp: 35.1, high_confidence_count: 45, farmer_advisory: "Severe fire activity in your zone. Alternatives like baling are highly recommended to prevent soil degradation.", authority_summary: "56 detections in Bathinda.", avg_lat: 30.2110, avg_lon: 74.9455, wind_direction: "W", wind_speed_kmh: 8.4, blowing_towards_delhi: false, created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { district: "Patiala", state: "Punjab", detection_count: 18, avg_frp: 14.2, high_confidence_count: 12, farmer_advisory: "Smoke trajectory is hazardous. Stop burning immediately to comply with NGT directives.", authority_summary: "18 detections in Patiala.", avg_lat: 30.3398, avg_lon: 76.3869, wind_direction: "S", wind_speed_kmh: 12.0, blowing_towards_delhi: true, created_at: new Date(Date.now() - 1000 * 60 * 240).toISOString() }
];

export const ApiService = {
  getAlerts: async (): Promise<Alert[]> => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/alerts`);
      const data = await res.json();
      return (data.alerts && data.alerts.length > 0) ? data.alerts : DEMO_ALERTS;
    } catch (e) {
      console.error("Using demo alerts", e);
      return DEMO_ALERTS;
    }
  },

  getRawFires: async (): Promise<RawFire[]> => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/raw_fires`);
      const data = await res.json();
      return (data.fires && data.fires.length > 0) ? data.fires : DEMO_RAW_FIRES;
    } catch (e) {
      console.error("Using demo raw fires", e);
      return DEMO_RAW_FIRES;
    }
  },

  getAlertLogs: async (): Promise<AlertLog[]> => {
    try {
      const res = await fetch(`${API_BASE}/api/v1/alert_logs`);
      const data = await res.json();
      return (data.logs && data.logs.length > 0) ? data.logs : DEMO_ALERT_LOGS;
    } catch (e) {
      console.error("Using demo alert logs", e);
      return DEMO_ALERT_LOGS;
    }
  },

  checkHealth: async (): Promise<boolean> => {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return res.ok;
    } catch {
      return false; // Still returning false so the UI shows "Backend Offline" accurately, even while showing demo data
    }
  }
};
