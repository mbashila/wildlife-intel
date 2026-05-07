/**
 * GBIF API Integration
 * Fetches real-time wildlife occurrence data from Global Biodiversity Information Facility
 * API Reference: https://www.gbif.org/developer/summary
 */

const GBIF_API_BASE = "https://api.gbif.org/v1";

// Common name mapping for Zambian wildlife
function getCommonName(scientificName) {
  const nameMap = {
    'Kobus vardonii': 'Puku Antelope',
    'Vanellus senegallus': 'African Lapwing',
    'Kobus leche': 'Lechwe',
    'Syncerus caffer': 'African Buffalo',
    'Loxodonta africana': 'African Elephant',
    'Hippopotamus amphibius': 'Hippopotamus',
    'Giraffa camelopardalis': 'Giraffe',
    'Panthera leo': 'African Lion',
    'Panthera pardus': 'African Leopard',
    'Crocuta crocuta': 'Spotted Hyena',
    'Lycaon pictus': 'African Wild Dog',
    'Diceros bicornis': 'Black Rhinoceros',
    'Equus quagga': 'Plains Zebra',
    'Phacochoerus africanus': 'Warthog',
    'Cercopithecus mitis': 'Vervet Monkey',
    'Papio ursinus': 'Chacma Baboon',
    'Tragelaphus strepsiceros': 'Greater Kudu',
    'Aepyceros melampus': 'Impala',
    'Sylvicapra grimmia': 'Common Duiker'
  };
  
  return nameMap[scientificName] || scientificName;
}

/**
 * Fetch wildlife observations from GBIF
 * @param {Object} options - Query options
 * @param {number} options.limit - Number of records to fetch (default: 50)
 * @param {string} options.country - Country code (e.g., 'ZM' for Zambia)
 * @param {number} options.minLatitude - Southern boundary
 * @param {number} options.maxLatitude - Northern boundary
 * @param {number} options.minLongitude - Western boundary
 * @param {number} options.maxLongitude - Eastern boundary
 * @param {string} options.kingdom - Filter by kingdom (e.g., 'Animalia')
 * @returns {Promise<Array>} Array of animal observations
 */
export async function fetchGBIFObservations(options = {}) {
  const {
    limit = 50,
    country = "ZM", // Zambia
    minLatitude = -18.0,
    maxLatitude = -8.0,
    minLongitude = 21.5,
    maxLongitude = 33.8,
    kingdom = "Animalia",
  } = options;

  try {
    const params = new URLSearchParams({
      limit,
      country,
      minLatitude,
      maxLatitude,
      minLongitude,
      maxLongitude,
      kingdom,
      hasCoordinates: true,
      hasGeometry: false,
    });

    const response = await fetch(
      `${GBIF_API_BASE}/occurrence/search?${params.toString()}`,
    );

    if (!response.ok) {
      throw new Error(`GBIF API error: ${response.status}`);
    }

    const data = await response.json();

    // Transform GBIF data to match map marker format
    return data.results
      .filter((obs) => obs.decimalLatitude && obs.decimalLongitude) // Filter out invalid coordinates
      .map((obs) => ({
        key: `gbif-${obs.key}`,
        id: obs.key,
        decimalLatitude: obs.decimalLatitude,
        decimalLongitude: obs.decimalLongitude,
        species: getCommonName(obs.scientificName) || obs.species || "Unknown Species",
        speciesKey: obs.speciesKey,
        scientificName: obs.scientificName,
        datasetName: obs.datasetName,
        eventDate: obs.eventDate,
        publisher: obs.publisherTitle,
        source: "GBIF",
        url: `https://www.gbif.org/occurrence/${obs.key}`,
        coordinates: [obs.decimalLatitude, obs.decimalLongitude],
      }));
  } catch (error) {
    console.error("Error fetching GBIF observations:", error);
    return [];
  }
}

/**
 * Fetch specific species data from GBIF
 * @param {string} speciesName - Common or scientific name of species
 * @param {number} limit - Number of records to fetch
 * @returns {Promise<Array>} Array of observations for the species
 */
export async function fetchGBIFSpeciesData(speciesName, limit = 50) {
  try {
    const params = new URLSearchParams({
      scientificName: speciesName,
      limit,
      country: "ZM",
      hasCoordinates: true,
      minLatitude: -18.0,
      maxLatitude: -8.0,
      minLongitude: 21.5,
      maxLongitude: 33.8,
    });

    const response = await fetch(
      `${GBIF_API_BASE}/occurrence/search?${params.toString()}`,
    );

    const data = await response.json();

    return data.results.map((obs) => ({
      key: `gbif-${obs.key}`,
      coordinates: [obs.decimalLatitude, obs.decimalLongitude],
      species: obs.species,
      eventDate: obs.eventDate,
      source: "GBIF",
    }));
  } catch (error) {
    console.error("Error fetching GBIF species data:", error);
    return [];
  }
}

/**
 * Get species list suggestions from GBIF
 * @param {string} query - Search term
 * @returns {Promise<Array>} Species suggestions
 */
export async function searchGBIFSpecies(query) {
  try {
    const response = await fetch(
      `${GBIF_API_BASE}/species/suggest?q=${encodeURIComponent(query)}`,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error searching GBIF species:", error);
    return [];
  }
}
