export const animalSpecies = [
  { id: 'african-elephant', name: 'African Elephant', scientific: 'Loxodonta africana', status: 'Vulnerable', icon: '🐘', color: '#8c6b4a', population: 21000, tracked: 1247 },
  { id: 'african-buffalo', name: 'African Buffalo', scientific: 'Syncerus caffer', status: 'Vulnerable', icon: '�', color: '#6b5035', population: 45000, tracked: 890 },
  { id: 'zebra', name: 'Plains Zebra', scientific: 'Equus quagga', status: 'Vulnerable', icon: '�', color: '#94a3b8', population: 32000, tracked: 620 },
  { id: 'giraffe', name: 'Thornicroft Giraffe', scientific: 'Giraffa camelopardalis thornicrofti', status: 'Endangered', icon: '🦒', color: '#f59e0b', population: 1500, tracked: 342 },
  { id: 'hippo', name: 'Hippopotamus', scientific: 'Hippopotamus amphibius', status: 'Vulnerable', icon: '🦛', color: '#3b82f6', population: 15000, tracked: 410 },
  { id: 'african-wild-dog', name: 'African Wild Dog', scientific: 'Lycaon pictus', status: 'Endangered', icon: '�', color: '#ef4444', population: 450, tracked: 178 },
  { id: 'leopard', name: 'African Leopard', scientific: 'Panthera pardus', status: 'Vulnerable', icon: '�', color: '#22c55e', population: 3500, tracked: 267 },
  { id: 'lion', name: 'African Lion', scientific: 'Panthera leo', status: 'Vulnerable', icon: '🦁', color: '#dc2626', population: 1200, tracked: 345 },
  { id: 'crocodile', name: 'Nile Crocodile', scientific: 'Crocodylus niloticus', status: 'Vulnerable', icon: '🐊', color: '#14b8a6', population: 8000, tracked: 190 },
  { id: 'rhino', name: 'Black Rhinoceros', scientific: 'Diceros bicornis', status: 'Endangered', icon: '🦏', color: '#e2e8f0', population: 40, tracked: 38 },
];

// South Luangwa National Park
const southLuangwa = [
  [-13.07, 31.55], [-13.20, 31.62], [-13.35, 31.48], [-13.10, 31.70],
  [-13.25, 31.40], [-12.95, 31.58], [-13.40, 31.65], [-13.15, 31.52],
];

// Kafue National Park
const kafue = [
  [-14.80, 25.85], [-15.10, 26.00], [-14.60, 25.70], [-15.30, 25.95],
  [-14.90, 26.10], [-15.00, 25.80], [-14.70, 26.05], [-15.20, 25.90],
];

// Lower Zambezi National Park
const lowerZambezi = [
  [-15.30, 29.50], [-15.25, 29.60], [-15.40, 29.45], [-15.35, 29.55],
  [-15.20, 29.48], [-15.28, 29.65], [-15.38, 29.52], [-15.22, 29.58],
];

// North Luangwa National Park
const northLuangwa = [
  [-12.10, 32.10], [-12.20, 32.00], [-12.05, 32.20], [-12.30, 32.05],
  [-12.15, 32.15], [-12.25, 31.95], [-12.00, 32.08], [-12.35, 32.12],
];

// Liuwa Plain National Park
const liuwaPlain = [
  [-14.55, 22.65], [-14.60, 22.75], [-14.50, 22.55], [-14.65, 22.70],
  [-14.45, 22.60], [-14.70, 22.80], [-14.58, 22.50], [-14.52, 22.72],
];

export const generateAnimalMarkers = () => {
  const markers = [];
  let id = 1;

  const addMarkers = (species, locations, count) => {
    for (let i = 0; i < count; i++) {
      const base = locations[i % locations.length];
      markers.push({
        id: id++,
        speciesId: species.id,
        species: species.name,
        scientific: species.scientific,
        status: species.status,
        icon: species.icon,
        color: species.color,
        lat: base[0] + (Math.random() - 0.5) * 0.4,
        lng: base[1] + (Math.random() - 0.5) * 0.4,
        lastSeen: new Date(Date.now() - Math.random() * 86400000 * 7).toISOString(),
        speed: (Math.random() * 15).toFixed(1),
        heartRate: Math.floor(30 + Math.random() * 100),
        temperature: (35 + Math.random() * 5).toFixed(1),
        altitude: Math.floor(Math.random() * 4000),
        batteryLevel: Math.floor(20 + Math.random() * 80),
        signalStrength: Math.floor(40 + Math.random() * 60),
        name: `${species.icon} ${species.name.split(' ')[0]}-${String(i + 1).padStart(3, '0')}`,
        trail: generateTrail(base, 12),
      });
    }
  };

  addMarkers(animalSpecies[0], southLuangwa, 8);   // Elephants – South Luangwa
  addMarkers(animalSpecies[1], kafue, 8);            // Buffalo – Kafue
  addMarkers(animalSpecies[2], liuwaPlain, 8);       // Zebra – Liuwa Plain
  addMarkers(animalSpecies[3], southLuangwa, 6);     // Giraffe – South Luangwa
  addMarkers(animalSpecies[4], lowerZambezi, 6);     // Hippo – Lower Zambezi
  addMarkers(animalSpecies[5], kafue, 6);            // Wild Dog – Kafue
  addMarkers(animalSpecies[6], southLuangwa, 6);     // Leopard – South Luangwa
  addMarkers(animalSpecies[7], kafue, 6);            // Lion – Kafue
  addMarkers(animalSpecies[8], lowerZambezi, 4);     // Crocodile – Lower Zambezi
  addMarkers(animalSpecies[9], northLuangwa, 4);     // Rhino – North Luangwa

  return markers;
};

function generateTrail(base, points) {
  const trail = [];
  let lat = base[0];
  let lng = base[1];
  for (let i = 0; i < points; i++) {
    lat += (Math.random() - 0.5) * 0.08;
    lng += (Math.random() - 0.5) * 0.08;
    trail.push([lat, lng]);
  }
  return trail;
}

export const generateHeatmapData = (markers) => {
  return markers.map(m => [m.lat, m.lng, 0.5 + Math.random() * 0.5]);
};

export const dashboardStats = {
  totalAnimals: 3271,
  endangeredSpecies: 6,
  activeAlerts: 14,
  satellitesOnline: 8,
  coverageArea: '2.4M km²',
  dataPointsToday: 48920,
};

export const populationTrend = [
  { month: 'Jan', elephants: 1180, tigers: 310, gorillas: 270, pandas: 390 },
  { month: 'Feb', elephants: 1195, tigers: 315, gorillas: 272, pandas: 395 },
  { month: 'Mar', elephants: 1210, tigers: 320, gorillas: 278, pandas: 398 },
  { month: 'Apr', elephants: 1205, tigers: 325, gorillas: 280, pandas: 402 },
  { month: 'May', elephants: 1220, tigers: 328, gorillas: 283, pandas: 405 },
  { month: 'Jun', elephants: 1230, tigers: 332, gorillas: 285, pandas: 408 },
  { month: 'Jul', elephants: 1240, tigers: 335, gorillas: 287, pandas: 410 },
  { month: 'Aug', elephants: 1245, tigers: 338, gorillas: 288, pandas: 411 },
  { month: 'Sep', elephants: 1248, tigers: 340, gorillas: 289, pandas: 412 },
  { month: 'Oct', elephants: 1247, tigers: 342, gorillas: 289, pandas: 412 },
  { month: 'Nov', elephants: 1250, tigers: 344, gorillas: 290, pandas: 414 },
  { month: 'Dec', elephants: 1252, tigers: 345, gorillas: 291, pandas: 415 },
];

export const activityData = [
  { hour: '00:00', movements: 120, alerts: 2 },
  { hour: '02:00', movements: 85, alerts: 1 },
  { hour: '04:00', movements: 200, alerts: 3 },
  { hour: '06:00', movements: 450, alerts: 5 },
  { hour: '08:00', movements: 680, alerts: 4 },
  { hour: '10:00', movements: 520, alerts: 2 },
  { hour: '12:00', movements: 310, alerts: 1 },
  { hour: '14:00', movements: 400, alerts: 3 },
  { hour: '16:00', movements: 590, alerts: 6 },
  { hour: '18:00', movements: 720, alerts: 8 },
  { hour: '20:00', movements: 480, alerts: 4 },
  { hour: '22:00', movements: 250, alerts: 3 },
];

export const regionData = [
  { name: 'South Luangwa', animals: 5420, species: 8, alerts: 4 },
  { name: 'Kafue', animals: 3210, species: 7, alerts: 3 },
  { name: 'Lower Zambezi', animals: 2150, species: 6, alerts: 2 },
  { name: 'North Luangwa', animals: 1890, species: 5, alerts: 1 },
  { name: 'Liuwa Plain', animals: 1760, species: 4, alerts: 2 },
  { name: 'Kasanka', animals: 980, species: 5, alerts: 1 },
];

export const recentAlerts = [
  { id: 1, type: 'danger', title: 'Poaching Activity Detected', description: 'Unusual human movement near elephant corridor in South Luangwa', location: 'South Luangwa, Zambia', time: '2 min ago', species: 'African Elephant' },
  { id: 2, type: 'warning', title: 'Habitat Encroachment', description: 'Deforestation detected near Kafue National Park boundary', location: 'Kafue, Zambia', time: '15 min ago', species: 'African Wild Dog' },
  { id: 3, type: 'info', title: 'Migration Pattern Shift', description: 'Zebra herd deviating from expected Liuwa Plain migration route', location: 'Liuwa Plain, Zambia', time: '32 min ago', species: 'Plains Zebra' },
  { id: 4, type: 'danger', title: 'Injured Animal Detected', description: 'Rhino RH-003 showing reduced movement and low heart rate', location: 'North Luangwa, Zambia', time: '1 hr ago', species: 'Black Rhinoceros' },
  { id: 5, type: 'warning', title: 'Territory Conflict', description: 'Two lion prides converging near watering hole', location: 'Kafue, Zambia', time: '1.5 hr ago', species: 'African Lion' },
  { id: 6, type: 'info', title: 'New Calf Detected', description: 'Satellite imagery confirms new elephant calf in tracked herd', location: 'South Luangwa, Zambia', time: '2 hr ago', species: 'African Elephant' },
  { id: 7, type: 'danger', title: 'Illegal Activity Near Reserve', description: 'Suspicious activity detected near Lower Zambezi boundary', location: 'Lower Zambezi, Zambia', time: '3 hr ago', species: 'Hippopotamus' },
  { id: 8, type: 'warning', title: 'Drought Warning', description: 'Water levels critically low at Liuwa Plain watering holes', location: 'Liuwa Plain, Zambia', time: '4 hr ago', species: 'African Buffalo' },
];

export const conservationMetrics = [
  { label: 'Habitats Protected', value: 142, unit: 'zones', change: +8 },
  { label: 'Poaching Incidents Prevented', value: 34, unit: 'this month', change: -12 },
  { label: 'Species Recovery Programs', value: 23, unit: 'active', change: +3 },
  { label: 'Satellite Uptime', value: 99.7, unit: '%', change: +0.2 },
  { label: 'AI Accuracy Rate', value: 96.4, unit: '%', change: +1.1 },
  { label: 'Rangers Deployed', value: 847, unit: 'personnel', change: +45 },
];
