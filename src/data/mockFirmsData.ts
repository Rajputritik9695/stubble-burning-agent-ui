export interface FirmsRecord {
  id: string;
  latitude: number;
  longitude: number;
  brightness: number;
  confidence: 'low' | 'nominal' | 'high';
  acq_date: string;
  acq_time: string;
}

const generateId = () => Math.random().toString(36).substr(2, 9);

export const mockFirmsData: FirmsRecord[] = [
  {
    id: generateId(),
    latitude: 30.7333,
    longitude: 76.7794,
    brightness: 345.2,
    confidence: 'high',
    acq_date: new Date().toISOString().split('T')[0],
    acq_time: '1430',
  },
  {
    id: generateId(),
    latitude: 31.1471,
    longitude: 75.3412,
    brightness: 330.1,
    confidence: 'nominal',
    acq_date: new Date().toISOString().split('T')[0],
    acq_time: '1215',
  },
  {
    id: generateId(),
    latitude: 29.9695,
    longitude: 76.8782,
    brightness: 350.8,
    confidence: 'high',
    acq_date: new Date().toISOString().split('T')[0],
    acq_time: '1545',
  },
  {
    id: generateId(),
    latitude: 30.2109,
    longitude: 74.9454,
    brightness: 310.5,
    confidence: 'low',
    acq_date: new Date().toISOString().split('T')[0],
    acq_time: '0930',
  },
  {
    id: generateId(),
    latitude: 30.9009,
    longitude: 75.8572,
    brightness: 340.0,
    confidence: 'high',
    acq_date: new Date().toISOString().split('T')[0],
    acq_time: '1100',
  }
];
