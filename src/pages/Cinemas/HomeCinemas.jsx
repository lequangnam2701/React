import { useState, useEffect } from 'react';
import { MapPin, X } from 'lucide-react';
import { Link } from "react-router-dom";


const regions = ["California", "New York", "Texas", "Florida", "Illinois", "Pennsylvania"];

const TOKEN_KEY = 'token';

const getAuthToken = () => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
};
const snackService = {
 
  getAuthHeaders: () => {
    const token = getAuthToken();
    console.log(token);
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  },
};

function getDistance(coord1, coord2) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(coord2.lat - coord1.lat);
  const dLng = toRad(coord2.lng - coord1.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(coord1.lat)) * Math.cos(toRad(coord2.lat)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees) {
  return degrees * Math.PI / 180;
}

function findClosestRegion(cityName) {
  const lowerCityName = cityName.toLowerCase();
  const cityMapping = {
    'los angeles': 'California',
    'san francisco': 'California',
    'new york': 'New York',
    'houston': 'Texas',
    'miami': 'Florida',
    'chicago': 'Illinois',
    'philadelphia': 'Pennsylvania'
  };

  for (const [key, value] of Object.entries(cityMapping)) {
    if (lowerCityName.includes(key)) {
      return value;
    }
  }

  for (const region of regions) {
    if (lowerCityName.includes(region.toLowerCase())) {
      return region;
    }
  }

  return regions[0];
}

const Map = ({ userLocation, visibleCinemas, onClose, onSelectCinema }) => {
  const [setMapLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setMapLoaded(true), 500);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center">
      <div className="bg-gray-800 rounded-lg w-full max-w-4xl max-h-screen overflow-hidden shadow-xl">
        <div className="flex justify-between items-center p-4 border-b border-gray-700">
          <h3 className="text-lg font-bold">Nearby Cinemas</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X />
          </button>
        </div>

        <div className="p-4 max-h-64 overflow-y-auto">
          <div className="space-y-3">
            {visibleCinemas.map(cinema => (
              <div
                key={cinema.id}
                className="flex items-center p-2 rounded hover:bg-gray-700 cursor-pointer"
                onClick={() => onSelectCinema(cinema)}
              >
                <img
                  src={cinema.image || "https://via.placeholder.com/64x48"}
                  alt={cinema.name}
                  className="w-16 h-12 object-cover rounded mr-3"
                />
                <div>
                  <h4 className="font-bold">{cinema.name}</h4>
                  <div className="flex flex-wrap gap-1 text-xs text-gray-400">
                    {cinema.features && cinema.features.map((feature, idx) => (
                      <span key={idx} className="bg-gray-700 px-1 rounded">{feature}</span>
                    ))}
                  </div>
                </div>
                <div className="ml-auto text-sm text-gray-400">
                  {cinema.location && userLocation && getDistance(userLocation, cinema.location).toFixed(1)} km
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function Cinemas() {
  const [selectedRegion, setSelectedRegion] = useState("California");
  const [mapVisible, setMapVisible] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [nearbyCinemas, setNearbyCinemas] = useState([]);
  const [locationError, setLocationError] = useState(null);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [currentCity, setCurrentCity] = useState(null);

  // API state
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    feature: null,
    searchQuery: ''
  });

  // Fetch cinemas from API
  useEffect(() => {
    const fetchCinemas = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8001/api/cinemas', {
          headers: snackService.getAuthHeaders()
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Transform API data to match component structure
        const transformedCinemas = data.map(cinema => ({
          id: cinema.id,
          region: cinema.stateName,
          title: cinema.name,
          name: cinema.name, // Keep both for compatibility
          image: cinema.image || "https://via.placeholder.com/400x300",
          alt: cinema.name,
          features: cinema.features || ["STANDARD"],
          link: "#",
          location: cinema.location || { lat: 0, lng: 0 }
        }));

        setCinemas(transformedCinemas);
        setError(null);
      } catch (err) {
        console.error('Error fetching cinemas:', err);
        setError('Failed to load cinemas. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCinemas();
  }, []);

  const applyFilters = () => {
    let filtered = cinemas.filter(cinema => cinema.region === selectedRegion);

    if (filters.feature) {
      filtered = filtered.filter(cinema =>
        cinema.features.includes(filters.feature)
      );
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(cinema =>
        cinema.title.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredAndSearchedCinemas = applyFilters();

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const userCoords = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(userCoords);

          const nearby = cinemas
            .filter(cinema => cinema.location && cinema.location.lat && cinema.location.lng)
            .map(cinema => ({
              ...cinema,
              distance: getDistance(userCoords, cinema.location)
            }))
            .sort((a, b) => a.distance - b.distance)
            .slice(0, 5);

          setNearbyCinemas(nearby);
          setMapVisible(true);

          try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${userCoords.lat}&lon=${userCoords.lng}&format=json`);
            const data = await response.json();

            let city = null;

            if (data.address) {
              city = data.address.city || data.address.town || data.address.suburb || data.address.state;
            }

            if (city) {
              setCurrentCity(city);

              const matchedRegion = findClosestRegion(city);
              if (matchedRegion) {
                setSelectedRegion(matchedRegion);
              }
            }
          } catch (error) {
            console.error("Error fetching location data:", error);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocationError("Unable to get your location. Please check your browser's location permissions.");
        }
      );
    } else {
      setLocationError("Your browser does not support geolocation.");
    }
  };

  const handleCloseMap = () => {
    setMapVisible(false);
  };

  const handleSelectCinema = (cinema) => {
    setSelectedCinema(cinema);
    setMapVisible(false);
  };

  const CinemaDetailsModal = ({ cinema, onClose }) => {
    return (
      <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center">
        <div className="bg-gray-800 rounded-lg w-full max-w-2xl max-h-screen overflow-hidden">
          <div className="flex justify-between items-center p-4 border-b border-gray-700">
            <h2 className="text-xl font-bold">{cinema.title}</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X />
            </button>
          </div>

          <div className="p-4">
            <div className="flex flex-col md:flex-row">
              <img
                src={cinema.image}
                alt={cinema.alt}
                className="w-full md:w-1/2 object-cover rounded h-64"
              />
              <div className="md:ml-4 mt-4 md:mt-0">
                <h3 className="font-bold text-lg mb-2">Cinema Information</h3>
                <div className="space-y-2">
                  <p className="flex items-center">
                    <MapPin className="mr-2 text-red-500" />
                    <span>
                      {cinema.region} {userLocation && cinema.location && `(${getDistance(userLocation, cinema.location).toFixed(1)} km away)`}
                    </span>
                  </p>
                  <div>
                    <h4 className="font-semibold mb-1">Screen Types:</h4>
                    <div className="flex flex-wrap gap-2">
                      {cinema.features.map((feature, idx) => (
                        <span key={idx} className="bg-gray-700 px-2 py-1 rounded text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Now Showing:</h4>
                  <p className="text-sm text-gray-400">Please visit the cinema's website or app to view showtimes.</p>
                  <div className="mt-4">

                     <Link
                      to="/HoytsXtremeScreen"
                      state={{
                        image: cinema.image,
                        alt: cinema.alt,
                        title: cinema.title,
                        features: cinema.features,
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded inline-block"
                    >
                      Book Now
                   </Link>


                  </div>
                </div>
              </div>
            </div>

            {/* <div className="mt-6">
              <h3 className="font-bold text-lg mb-2">Location</h3>
              <div className="bg-gray-700 h-40 rounded relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="text-red-500 text-4xl mx-auto" />
                    <p className="mt-2 text-sm">
                      {cinema.location && `${cinema.location.lat.toFixed(4)}, ${cinema.location.lng.toFixed(4)}`}
                    </p>
                  </div>
                </div>
              </div>
            </div> */}

            <div className="mt-6">
              <h3 className="font-bold text-lg mb-2">Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {['Free WiFi', 'Comfortable Waiting Area', 'Concession Stand', 'Clean Restrooms', 'Parking Available', 'Luggage Storage'].map((amenity, idx) => (
                  <div key={idx} className="flex items-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                    <span className="text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const FilterDropdown = ({ features, onFeatureSelect }) => {
    const allFeatures = Array.from(new Set(cinemas.flatMap(cinema => cinema.features)));

    return (
      <div className="relative inline-block text-left">
        <select
          className="hidden bg-gray-700 border border-gray-600 text-sm rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
          onChange={(e) => onFeatureSelect(e.target.value)}
          value={features || ''}
        >
          <option value="">All Screen Types</option>
          {allFeatures.map((feature, idx) => (
            <option key={idx} value={feature}>
              {feature}
            </option>
          ))}
        </select>
      </div>
    );
  };

  const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSearch(query);
    };

    return (
      <form onSubmit={handleSubmit} className="relative hidden">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cinemas..."
          className="w-full bg-gray-700 border border-gray-600 rounded py-2 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-red-500"
        />
        <button
          type="submit"
          className="absolute right-2 top-2 text-gray-400 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Cinemas</h1>
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Cinemas</h1>
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-red-700 rounded-full flex items-center justify-center mb-4">
            <X className="text-white text-xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Error Loading Cinemas</h3>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-full text-sm"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Get unique regions from API data
  const availableRegions = Array.from(new Set(cinemas.map(cinema => cinema.region)));

  return (
    <div className="container mx-auto px-4 py-8">
      {/* <h1 className="text-3xl font-bold mb-8 text-center">Cinemas</h1> */}

      {currentCity && (
        <div className="mb-4 bg-gray-800 p-3 rounded-lg">
          <p className="text-center">
            We detected you're in: <span className="font-bold">{currentCity}</span>.
            Showing cinemas in <span className="font-bold">{selectedRegion}</span>.
          </p>
        </div>
      )}

      {locationError && (
        <div className="mb-4 bg-red-900 text-white p-3 rounded-lg">
          <p className="text-center">{locationError}</p>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
        <div className="flex flex-wrap gap-2">
          {availableRegions.map(region => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={`px-4 py-2 rounded-full text-sm ${selectedRegion === region
                ? 'bg-red-600 text-white'
                : 'bg-gray-700 hover:bg-gray-600'
                }`}
            >
              {region}
            </button>
          ))}
        </div>

        <button
          onClick={handleUseCurrentLocation}
          className="flex items-center bg-gray-700 hover:bg-gray-600 text-sm px-4 py-2 rounded-full hidden"
        >
          <MapPin className="mr-2" />
          Find Nearby Cinemas
        </button>
      </div>

      <div className="flex flex-col md:flex-row mb-6 space-y-4 md:space-y-0 md:space-x-4">
        <div className="md:w-1/3">
          <SearchBar
            onSearch={(query) => setFilters(prev => ({ ...prev, searchQuery: query }))}
          />
        </div>
        <div>
          <FilterDropdown
            features={filters.feature}
            onFeatureSelect={(feature) => setFilters(prev => ({ ...prev, feature }))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSearchedCinemas.map(cinema => (
          <div
            key={cinema.id}
            className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleSelectCinema(cinema)}
          >
            <img
              src={cinema.image}
              alt={cinema.alt}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{cinema.title}</h3>
              <div className="flex flex-wrap gap-1 mb-3">
                {cinema.features.map((feature, idx) => (
                  <span key={idx} className="bg-gray-700 px-2 py-1 rounded text-xs">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">
                  <MapPin className="inline mr-1" /> {cinema.region}
                </span>
                {userLocation && cinema.location && (
                  <span className="text-gray-400 text-sm">
                    {getDistance(userLocation, cinema.location).toFixed(1)} km
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* {filteredAndSearchedCinemas.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <X className="text-gray-500 text-xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">No Cinemas Found</h3>
          <p className="text-gray-400">
            No cinemas match your search criteria.
            Please try different filters.
          </p>
          <button
            onClick={() => setFilters({ feature: null, searchQuery: '' })}
            className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-full text-sm"
          >
            Clear Filters
          </button>
        </div>
      )} */}

      {mapVisible && userLocation && (
        <Map
          userLocation={userLocation}
          visibleCinemas={nearbyCinemas}
          onClose={handleCloseMap}
          onSelectCinema={handleSelectCinema}
        />
      )}

      {selectedCinema && (
        <CinemaDetailsModal
          cinema={selectedCinema}
          onClose={() => setSelectedCinema(null)}
        />
      )}
    </div>
  );
}

export default Cinemas;