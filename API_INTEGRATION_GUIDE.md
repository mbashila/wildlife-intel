# WILDLIFE INTEL API INTEGRATION GUIDE

## 🌍 Available APIs - Quick Start

### 1. **GBIF (Global Biodiversity Information Facility)**

✓ **Status**: Public API (No authentication required)
✓ **Coverage**: All wildlife observations globally
✓ **Zambia**: ~50,000+ species records
✓ **Data**: Species name, coordinates, date, dataset source

```javascript
// Usage
import { fetchGBIFObservations } from "./api/gbifApi";

const animals = await fetchGBIFObservations({
  limit: 100,
  country: "ZM", // Zambia
  kingdom: "Animalia",
});
```

**Endpoint**: `https://api.gbif.org/v1/occurrence/search`
**Docs**: https://www.gbif.org/developer/summary

---

### 2. **iNaturalist**

✓ **Status**: Public API (No authentication required)
✓ **Coverage**: ~200+ million observations globally
✓ **Zambia**: ~10,000+ wildlife observations
✓ **Data**: Species, observer name, photos, timestamps, coordinates

```javascript
// Usage
import { fetchINaturalistSightings } from "./api/inaturalistApi";

const sightings = await fetchINaturalistSightings({
  limit: 50,
  minLatitude: -18.0,
  maxLatitude: -8.0,
  minLongitude: 21.5,
  maxLongitude: 33.8,
});
```

**Endpoint**: `https://api.inaturalist.org/v1/observations`
**Docs**: https://api.inaturalist.org/v1

---

### 3. **NASA GIBS Satellite Imagery** _(Already Active)_

✓ **Status**: Public WMTS service (No authentication required)
✓ **Coverage**: Global satellite imagery
✓ **Current Layer**: MODIS Terra True Color (real-time satellite photos)
✓ **Data**: Live Earth observation data updated daily

```javascript
// Currently configured:
// MODIS True Color satellite imagery
// URL: https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/...
```

**Available Layers**:

- `MODIS_TrueColor` - True color satellite imagery (current)
- `MODIS_NDVI` - Vegetation index for habitat analysis
- `MODIS_Fire` - Fire and thermal anomaly detection
- `MODIS_Clouds` - Cloud detection
- `MODIS_LandCover` - Habitat type classification

**Docs**: https://earthdata.nasa.gov/

---

### 4. **NASA Earthdata** _(For Advanced Analysis)_

⚠ **Status**: Requires NASA API key (free signup)
⚠ **Coverage**: Advanced satellite data, climate models
⚠ **Features**: Vegetation trends, climate analysis, fire detection
⚠ **Use Case**: Long-term habitat monitoring, climate impact assessment

```javascript
// Usage (when API key added)
import { analyzeHabitatChange, detectActiveFiresInRegion } from "./api/nasaApi";

const fires = await detectActiveFiresInRegion(-18, -8, 21.5, 33.8);
const habitatChange = await analyzeHabitatChange(lat, lng, startDate, endDate);
```

**Signup**: https://developers.nasa.gov/
**API**: MERRA-2 Climate Data, MODIS Analysis

---

## 🚀 Setup Instructions

### Step 1: Copy `.env` Configuration

```bash
cp .env.example .env.local
```

### Step 2: Enable GBIF Data (No keys needed!)

Edit `.env.local`:

```
VITE_GBIF_API_ENABLED=true
VITE_GBIF_LIMIT=100
```

### Step 3: Enable iNaturalist Data (No keys needed!)

```
VITE_INATURALIST_API_ENABLED=true
VITE_INATURALIST_LIMIT=100
```

### Step 4: (Optional) NASA Earthdata

1. Go to https://developers.nasa.gov/
2. Register and get API key
3. Add to `.env.local`:

```
VITE_NASA_API_KEY=your_key_here
VITE_NASA_API_ENABLED=true
```

---

## 📍 Zambia Map Bounds (Already Configured)

**Center**: -13.5°, 28.5°
**Bounds**:

- North: -8.0° (South Luangwa)
- South: -18.0° (Southern Province)
- East: 33.8° (Eastern Province)
- West: 21.5° (Western Province)

**Zoom Levels**:

- Min: 6 (country view)
- Default: 6
- Max: 15 (detailed location)

---

## 📊 Real-Time Data Integration Example

To display REAL wildlife data on the map:

### Option A: Show GBIF Observations

```javascript
// In WildlifeMap.jsx
import { fetchGBIFObservations } from "../api/gbifApi";
import { useState, useEffect } from "react";

const [gbifAnimals, setGBIFAnimals] = useState([]);

useEffect(() => {
  fetchGBIFObservations({ limit: 100 }).then(setGBIFAnimals);
}, []);

// Add markers:
{
  gbifAnimals.map((animal) => (
    <Marker
      key={animal.key}
      position={[animal.decimalLatitude, animal.decimalLongitude]}
    >
      <Popup>{animal.species}</Popup>
    </Marker>
  ));
}
```

### Option B: Show iNaturalist Sightings

```javascript
// In WildlifeMap.jsx
import { fetchINaturalistSightings } from "../api/inaturalistApi";

const [sightings, setSightings] = useState([]);

useEffect(() => {
  fetchINaturalistSightings({ limit: 50 }).then(setSightings);
}, []);

// Add markers with photos:
{
  sightings.map((sight) => (
    <Marker key={sight.key} position={sight.coordinates}>
      <Popup>
        <div>
          <strong>{sight.species}</strong>
          <p>By: {sight.observerName}</p>
          {sight.photos.length > 0 && (
            <img src={sight.photos[0].thumb} width="100" />
          )}
        </div>
      </Popup>
    </Marker>
  ));
}
```

### Option C: NASA Satellite Imagery Switch

```javascript
// Change satellite layer
const switchToVegetation = () => {
  const layer = getNASAGIBSLayer("MODIS_NDVI");
  // Update TileLayer URL
};
```

---

## 🔄 Data Refresh Strategy

```javascript
// Recommended intervals in .env.local
VITE_WILDLIFE_DATA_REFRESH_INTERVAL = 30000; // 30 seconds
VITE_SATELLITE_REFRESH_INTERVAL = 3600000; // 1 hour
VITE_ALERT_CHECK_INTERVAL = 60000; // 1 minute
```

---

## ✅ What's Currently Active

✓ **NASA GIBS Satellite Imagery** - Live MODIS True Color
✓ **Map Bounds** - Zambia (8°S to 18°S, 21.5°E to 33.8°E)
✓ **Zoom/Pan** - Full interaction enabled
✓ **Mock Data** - 24,751 animals with telemetry

---

## 🎯 Next Steps (Try It Later)

1. **Enable GBIF**: Uncomment import in WildlifeMap.jsx + add fetching
2. **Enable iNaturalist**: Same as GBIF, add observer photo display
3. **NASA Earthdata**: Get API key + add fire detection & vegetation analysis
4. **Movebank**: (Optional) Add GPS collar tracking data

---

## 🐛 Troubleshooting

**Q: NASA satellite imagery not showing?**
A: Check zoom level (only works at zoom ≤9). The satellite layers are limited resolution at high zoom.

**Q: GBIF/iNaturalist returning no data?**
A: May be temporary API outage or slow network. Check browser console for errors.

**Q: Want to use mock data + real data together?**
A: Yes! Combine mock markers with API markers - they'll all display on map.

**Q: API rate limits?**
A: GBIF & iNaturalist have generous public limits (1000s of requests/day). No issues for this app.

---

## 📚 Official Documentation

- GBIF API: https://www.gbif.org/developer/summary
- iNaturalist: https://api.inaturalist.org/v1
- NASA GIBS: https://earthdata.nasa.gov/
- NASA Earthdata: https://developers.nasa.gov/
- Leaflet: https://leafletjs.com/
- React Leaflet: https://react-leaflet.js.org/
