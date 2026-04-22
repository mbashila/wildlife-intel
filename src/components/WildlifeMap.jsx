import { useEffect, useRef, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { generateAnimalMarkers, generateHeatmapData } from '../data/mockData';

function HeatmapLayer({ data }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !data.length) return;
    let heat;
    import('leaflet.heat').then(() => {
      heat = L.heatLayer(data, {
        radius: 30,
        blur: 20,
        maxZoom: 10,
        gradient: {
          0.0: '#0d2b12',
          0.3: '#1a4d24',
          0.5: '#22642f',
          0.7: '#3dba56',
          0.9: '#6fd683',
          1.0: '#a8e8b5',
        },
      }).addTo(map);
    });
    return () => {
      if (heat) map.removeLayer(heat);
    };
  }, [map, data]);

  return null;
}

function createAnimalIcon(icon, color) {
  return L.divIcon({
    html: `<div style="
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: ${color}30;
      border: 2px solid ${color};
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      box-shadow: 0 0 12px ${color}40;
      cursor: pointer;
    ">${icon}</div>`,
    className: '',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

export default function WildlifeMap({ onSelectAnimal, filters }) {
  const markers = useMemo(() => generateAnimalMarkers(), []);
  const heatData = useMemo(() => generateHeatmapData(markers), [markers]);
  const [showHeatmap, setShowHeatmap] = useState(true);

  const filteredMarkers = useMemo(() => {
    if (!filters) return markers;
    return markers.filter((m) => {
      if (filters.species && filters.species !== 'all' && m.speciesId !== filters.species) return false;
      if (filters.status && filters.status !== 'all' && m.status !== filters.status) return false;
      return true;
    });
  }, [markers, filters]);

  return (
    <MapContainer
      center={[-13.5, 28.5]}
      zoom={6}
      minZoom={6}
      maxZoom={15}
      maxBounds={[[-8.0, 21.5], [-18.5, 33.8]]}
      maxBoundsViscosity={1.0}
      className="w-full h-full"
      zoomControl={true}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      {showHeatmap && <HeatmapLayer data={heatData} />}

      {filteredMarkers.map((animal) => (
        <Marker
          key={animal.id}
          position={[animal.lat, animal.lng]}
          icon={createAnimalIcon(animal.icon, animal.color)}
          eventHandlers={{
            click: () => onSelectAnimal?.(animal),
          }}
        >
          <Popup>
            <div style={{ minWidth: 180 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 24 }}>{animal.icon}</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#d4f5db' }}>{animal.name}</div>
                  <div style={{ fontSize: 11, color: '#6fd683', opacity: 0.7 }}>{animal.scientific}</div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, fontSize: 11, color: '#a8e8b5' }}>
                <span>Speed: {animal.speed} km/h</span>
                <span>HR: {animal.heartRate} BPM</span>
                <span>Temp: {animal.temperature}°C</span>
                <span>Alt: {animal.altitude}m</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {filteredMarkers.map(
        (animal) =>
          animal.trail &&
          animal.trail.length > 1 && (
            <Polyline
              key={`trail-${animal.id}`}
              positions={animal.trail}
              pathOptions={{
                color: animal.color,
                weight: 2,
                opacity: 0.4,
                dashArray: '6 4',
              }}
            />
          )
      )}
    </MapContainer>
  );
}
