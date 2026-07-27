import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Circle, Popup, Marker } from 'react-leaflet';
import L from 'leaflet';
import type { Alert, RawFire } from '../services/api';
import 'leaflet/dist/leaflet.css';
import { ArrowUp } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

interface Props {
  alerts: Alert[];
  rawFires: RawFire[];
  showRaw: boolean;
}

const getDirectionAngle = (dir: string | number) => {
  if (typeof dir === 'number') return dir;
  const dirs: Record<string, number> = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };
  return dirs[dir] || 0;
};

// Hardcoded district coordinates for the map display (simplified for demo)
const districtCoords: Record<string, [number, number]> = {
  "Sangrur": [30.2458, 75.8421],
  "Patiala": [30.3398, 76.3869],
  "Bathinda": [30.2110, 74.9455],
  "Ludhiana": [30.9010, 75.8573],
  "Moga": [30.8229, 75.1738],
  "Firozpur": [30.9234, 74.6107],
  "Muktsar": [30.4727, 74.5122],
  "Mansa": [29.9888, 75.3939],
  "Faridkot": [30.6769, 74.7431],
  "Tarn Taran": [31.4518, 74.9317],
  "Amritsar": [31.6340, 74.8723],
  "Gurdaspur": [32.0419, 75.4053]
};

const createWindArrowIcon = (direction: string | number, _speed: number) => {
  const angle = getDirectionAngle(direction);
  const html = renderToStaticMarkup(
    <div className="wind-arrow flex items-center justify-center" style={{ transform: `rotate(${angle}deg)`, width: '24px', height: '24px' }}>
      <ArrowUp size={16} color="white" />
    </div>
  );
  
  return L.divIcon({
    html,
    className: 'bg-blue-600 rounded-full flex items-center justify-center border-2 border-slate-900',
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

export default function AgentMap({ alerts, rawFires, showRaw }: Props) {
  // Center roughly over Punjab/Haryana
  const center: [number, number] = [30.9, 75.8];

  return (
    <div className="h-full w-full bg-slate-900 rounded-xl overflow-hidden shadow-lg border border-slate-700">
      <MapContainer center={center} zoom={7} style={{ height: '100%', width: '100%', backgroundColor: '#0f172a' }}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors'
        />
        
        {/* Raw Fire Points Layer */}
        {showRaw && rawFires.map((fire, i) => (
          <CircleMarker
            key={`raw-${i}`}
            center={[fire.lat, fire.lon]}
            radius={2}
            pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.6, weight: 0 }}
          />
        ))}

        {/* Aggregated Alerts Layer */}
        {alerts.map((alert, i) => {
          const coords = districtCoords[alert.district] || center; // Fallback if district not mapped
          // Use a large radius in meters so it appears as a zone and is not hidden by the arrow icon
          const radiusMeters = 15000 + (alert.detection_count * 500); 
          const color = alert.blowing_towards_delhi ? '#ef4444' : '#f97316'; // Red if towards delhi, orange otherwise

          return (
            <React.Fragment key={`alert-${i}`}>
              <Circle
                center={coords}
                radius={radiusMeters}
                pathOptions={{ color, fillColor: color, fillOpacity: 0.3, weight: 2 }}
              >
                <Popup className="bg-slate-800 text-white rounded-lg">
                  <div className="font-sans text-slate-800">
                    <h3 className="font-bold text-lg border-b border-slate-600 pb-1 mb-2">{alert.district}, {alert.state}</h3>
                    <p>🔥 <b>Detections:</b> {alert.detection_count}</p>
                    <p>🌡️ <b>Avg FRP:</b> {alert.avg_frp.toFixed(1)} MW</p>
                    <p>🎯 <b>High Confidence:</b> {alert.high_confidence_count}</p>
                    <p>💨 <b>Wind:</b> {alert.wind_speed_kmh} km/h {alert.wind_direction}</p>
                    {alert.blowing_towards_delhi && (
                      <p className="text-red-500 font-bold mt-2">⚠️ Blowing towards Delhi</p>
                    )}
                  </div>
                </Popup>
              </Circle>
              
              <Marker 
                position={coords} 
                icon={createWindArrowIcon(alert.wind_direction, alert.wind_speed_kmh)} 
              />
            </React.Fragment>
          );
        })}
      </MapContainer>
    </div>
  );
}
