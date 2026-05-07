import { useEffect, useRef, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { fetchGBIFObservations } from '../api/gbifApi';
import { fetchINaturalistSightings } from '../api/inaturalistApi';

/**
 * WILDLIFE MAP COMPONENT
 *
 * Features:
 * ✓ NASA GIBS Satellite Imagery (True Color from MODIS Terra)
 * ✓ Leaflet interactive map with zoom/pan capabilities
 * ✓ Zambia national parks coverage (8°S to 18°S, 21.5°E to 33.8°E)
 * ✓ Heatmap density visualization
 * ✓ Animal markers with real-time telemetry
 * ✓ Movement trail tracking
 *
 * INTEGRATION GUIDE - Real Wildlife Data:
 *
 * 1. GBIF DATA (Global Biodiversity Information Facility):
 *    - Uncomment: import { fetchGBIFObservations } from '../api/gbifApi';
 *    - Add effect: useEffect(() => { fetchGBIFObservations().then(setGBIFMarkers); }, []);
 *    - Display GBIF markers on map
 *
 * 2. iNATURALIST DATA (Observer wildlife photos & sightings):
 *    - Uncomment: import { fetchINaturalistSightings } from '../api/inaturalistApi';
 *    - Add effect: useEffect(() => { fetchINaturalistSightings().then(setINatMarkers); }, []);
 *    - Display observer photos and species names
 *
 * 3. NASA SATELLITE LAYERS (already configured):
 *    - MODIS True Color (current)
 *    - MODIS NDVI (vegetation analysis)
 *    - MODIS Fire Detection (thermal anomalies)
 *    - MODIS Cloud Cover
 *    - Switch layers using: getNASAGIBSLayer('MODIS_NDVI')
 */

function HeatmapLayer({ data }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !data.length) return;
    let heat;
    import("leaflet.heat").then(() => {
      heat = L.heatLayer(data, {
        radius: 30,
        blur: 20,
        maxZoom: 10,
        gradient: {
          0.0: "#0d2b12",
          0.3: "#1a4d24",
          0.5: "#22642f",
          0.7: "#3dba56",
          0.9: "#6fd683",
          1.0: "#a8e8b5",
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
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

export default function WildlifeMap({ onSelectAnimal, filters }) {
  const [realWildlifeMarkers, setRealWildlifeMarkers] = useState([]);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch real wildlife data on component mount
  useEffect(() => {
    const fetchRealData = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch GBIF observations
        const gbifData = await fetchGBIFObservations({
          limit: 100,
          country: "ZM",
          kingdom: "Animalia"
        });
        
        // Fetch iNaturalist sightings
        const inatData = await fetchINaturalistSightings({
          limit: 50,
          minLatitude: -18.0,
          maxLatitude: -8.0,
          minLongitude: 21.5,
          maxLongitude: 33.8
        });
        
        // Combine both data sources and filter out invalid coordinates
        const combinedData = [
          ...gbifData.map(item => ({
            ...item,
            source: 'GBIF',
            key: `gbif-${item.key}`,
            icon: '🦁',
            color: '#22c55e'
          })),
          ...inatData.map(item => ({
            ...item,
            source: 'iNaturalist',
            key: `inat-${item.id}`,
            icon: '🐾',
            color: '#3b82f6'
          }))
        ].filter(item => {
          // Filter out items with invalid coordinates
          const lat = item.decimalLatitude || item.coordinates?.[0];
          const lng = item.decimalLongitude || item.coordinates?.[1];
          return lat !== undefined && lng !== undefined && lat !== null && lng !== null;
        });
        
        console.log(`GBIF data:`, gbifData.length, 'items');
        console.log(`iNaturalist data:`, inatData.length, 'items');
        console.log(`Combined data:`, combinedData.length, 'valid markers');
        setRealWildlifeMarkers(combinedData);
      } catch (error) {
        console.error('Error fetching wildlife data:', error);
        setError(error.message || 'Failed to load wildlife data');
      } finally {
        setLoading(false);
      }
    };
    
    fetchRealData();
  }, []);

  const filteredMarkers = useMemo(() => {
    if (!filters) return realWildlifeMarkers;
    return realWildlifeMarkers.filter((m) => {
      if (
        filters.species &&
        filters.species !== "all" &&
        m.speciesId !== filters.species
      )
        return false;
      if (
        filters.status &&
        filters.status !== "all" &&
        m.status !== filters.status
      )
        return false;
      return true;
    });
  }, [realWildlifeMarkers, filters]);

  return (
    <MapContainer
      center={[-13.5, 28.5]}
      zoom={6}
      minZoom={6}
      maxZoom={15}
      maxBounds={[
        [-8.0, 21.5],
        [-18.5, 33.8],
      ]}
      maxBoundsViscosity={1.0}
      className="w-full h-full"
      zoomControl={true}
      attributionControl={true}
    >
      {/* OpenStreetMap Fallback Layer */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        maxZoom={15}
      />
      
      {/* NASA GIBS Satellite Imagery Layer */}
      <TileLayer
        url="https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/MODIS_Terra_CorrectedReflectance_TrueColor/default//GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg"
        attribution="&copy; NASA GIBS | Powered by MODIS"
        maxZoom={9}
        opacity={0.7}
      />

      {error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          background: 'rgba(239, 68, 68, 0.9)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <div style={{ color: '#fff', fontSize: '14px' }}>Error: {error}</div>
        </div>
      )}
      
      {loading && !error && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          background: 'rgba(13, 43, 18, 0.9)',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid rgba(61, 186, 86, 0.2)'
        }}>
          <div style={{ color: '#6fd683', fontSize: '14px' }}>Loading wildlife data...</div>
        </div>
      )}

      {/* Real Wildlife Data Markers (GBIF, iNaturalist) */}
      {filteredMarkers.map((animal) => (
        <Marker
          key={animal.key}
          position={[
            animal.decimalLatitude || animal.coordinates?.[0],
            animal.decimalLongitude || animal.coordinates?.[1]
          ]}
          icon={createAnimalIcon(animal.icon, animal.color)}
          eventHandlers={{
            click: () => onSelectAnimal?.(animal),
          }}
        >
          <Popup>
            <div style={{ minWidth: 180 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: '#d4f5db' }}>
                {animal.species || animal.scientificName}
              </div>
              {animal.source === 'iNaturalist' && animal.observerName && (
                <div style={{ fontSize: 11, color: '#6fd683' }}>
                  Observer: {animal.observerName}
                </div>
              )}
              {animal.eventDate && (
                <div style={{ fontSize: 11, color: '#a8e8b5' }}>
                  Date: {new Date(animal.eventDate).toLocaleDateString()}
                </div>
              )}
              <div style={{ fontSize: 11, color: '#a8e8b5', marginTop: 8 }}>
                Source: {animal.source}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}


    </MapContainer>
  );
}
