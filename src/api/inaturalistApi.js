/**
 * iNaturalist API Integration
 * Fetches real wildlife observations, photos, and observer data from iNaturalist
 * API Reference: https://api.inaturalist.org/v1
 */

const INATURALIST_API_BASE = "https://api.inaturalist.org/v1";

/**
 * Fetch wildlife sightings from iNaturalist
 * @param {Object} options - Query options
 * @param {number} options.limit - Number of observations to fetch (max 200, default: 50)
 * @param {number} options.minLatitude - Southern boundary (Zambia: -18.0)
 * @param {number} options.maxLatitude - Northern boundary (Zambia: -8.0)
 * @param {number} options.minLongitude - Western boundary (Zambia: 21.5)
 * @param {number} options.maxLongitude - Eastern boundary (Zambia: 33.8)
 * @param {string} options.taxon - Filter by taxon (e.g., 'Animalia')
 * @returns {Promise<Array>} Array of observations with photos and observer data
 */
export async function fetchINaturalistSightings(options = {}) {
  const {
    limit = 50,
    minLatitude = -18.0,
    maxLatitude = -8.0,
    minLongitude = 21.5,
    maxLongitude = 33.8,
    taxon = "Animalia",
  } = options;

  try {
    const params = new URLSearchParams({
      order_by: "created_at",
      order: "desc",
      per_page: Math.min(limit, 200), // iNaturalist max 200 per request
      nelat: maxLatitude,
      nelng: maxLongitude,
      swlat: minLatitude,
      swlng: minLongitude,
      taxon_id: taxon === "Animalia" ? 1 : taxon,
      quality_grade: "research", // Only research-grade observations
    });

    const response = await fetch(
      `${INATURALIST_API_BASE}/observations?${params.toString()}`,
    );

    if (!response.ok) {
      throw new Error(`iNaturalist API error: ${response.status}`);
    }

    const data = await response.json();

    // Transform iNaturalist data to match map marker format
    return data.results
      .filter((obs) => obs.geom?.coordinates?.[1] && obs.geom?.coordinates?.[0]) // Filter out invalid coordinates
      .map((obs) => ({
        key: `inat-${obs.id}`,
        id: obs.id,
        decimalLatitude: obs.geom?.coordinates[1],
        decimalLongitude: obs.geom?.coordinates[0],
        species:
          obs.species?.name || obs.common_names?.[0]?.name || "Unknown Species",
        scientificName: obs.taxon?.name,
        commonName: obs.common_names?.[0]?.name,
        observerName: obs.user?.name || obs.user?.login || "Anonymous",
        observedAt: obs.time_observed_at || obs.created_at,
        createdAt: obs.created_at,
        description: obs.description,
        photos: obs.photos.map((p) => ({
          url: p.url,
          thumb: p.thumb_url,
          medium: p.medium_url,
          large: p.large_url,
        })),
        source: "iNaturalist",
        accuracy: obs.positional_accuracy,
        url: `https://www.inaturalist.org/observations/${obs.id}`,
        coordinates: [
          obs.geom?.coordinates[1],
          obs.geom?.coordinates[0],
        ],
      }))
      .filter((obs) => obs.coordinates.length === 2); // Only include observations with valid coordinates
  } catch (error) {
    console.error("Error fetching iNaturalist sightings:", error);
    return [];
  }
}

/**
 * Fetch sightings by specific taxon
 * @param {string} taxonName - Taxon name (e.g., 'African Elephant')
 * @param {number} limit - Number of records to fetch
 * @returns {Promise<Array>} Array of observations
 */
export async function fetchINaturalistTaxon(taxonName, limit = 50) {
  try {
    const params = new URLSearchParams({
      q: taxonName,
      order_by: "created_at",
      order: "desc",
      per_page: Math.min(limit, 200),
      nelat: -8.0,
      nelng: 33.8,
      swlat: -18.0,
      swlng: 21.5,
      quality_grade: "research",
    });

    const response = await fetch(
      `${INATURALIST_API_BASE}/observations?${params.toString()}`,
    );

    const data = await response.json();

    return data.results.map((obs) => ({
      key: `inat-${obs.id}`,
      coordinates: [obs.geom?.coordinates[1], obs.geom?.coordinates[0]],
      species: obs.taxon?.name,
      commonName: obs.common_names?.[0]?.name,
      observerName: obs.user?.name,
      photos: obs.photos,
      observedAt: obs.time_observed_at,
      source: "iNaturalist",
    }));
  } catch (error) {
    console.error("Error fetching iNaturalist taxon data:", error);
    return [];
  }
}

/**
 * Search taxa on iNaturalist
 * @param {string} query - Search term
 * @returns {Promise<Array>} Taxa suggestions
 */
export async function searchINaturalistTaxa(query) {
  try {
    const response = await fetch(
      `${INATURALIST_API_BASE}/taxa/autocomplete?q=${encodeURIComponent(
        query,
      )}&rank=species`,
    );
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error("Error searching iNaturalist taxa:", error);
    return [];
  }
}

/**
 * Fetch sightings by specific observer
 * @param {string} observerName - iNaturalist username
 * @param {number} limit - Number of records to fetch
 * @returns {Promise<Array>} Array of observations by user
 */
export async function fetchObserverSightings(observerName, limit = 50) {
  try {
    const params = new URLSearchParams({
      user_id: observerName,
      per_page: Math.min(limit, 200),
      order_by: "created_at",
      order: "desc",
    });

    const response = await fetch(
      `${INATURALIST_API_BASE}/observations?${params.toString()}`,
    );

    const data = await response.json();

    return data.results.map((obs) => ({
      key: `inat-${obs.id}`,
      coordinates: [obs.geom?.coordinates[1], obs.geom?.coordinates[0]],
      species: obs.taxon?.name,
      observedAt: obs.time_observed_at,
      photos: obs.photos,
      source: "iNaturalist",
    }));
  } catch (error) {
    console.error("Error fetching observer sightings:", error);
    return [];
  }
}
