import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { Link } from "react-router-dom";


const TOKEN_KEY = 'token';

const getAuthToken = () => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
};

const snackService = {
  getAuthHeaders: () => {
    const token = getAuthToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  },
};

const SelectCinemas = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedArea = location.state?.selectedArea || '';
  
  const [cinemas, setCinemas] = useState([]);
  const [filteredCinemas, setFilteredCinemas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCinema, setSelectedCinema] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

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
          name: cinema.name,
          image: cinema.image || "https://via.placeholder.com/400x300",
          alt: cinema.name,
          features: cinema.features || ["STANDARD"],
          address: cinema.address || "Địa chỉ không có sẵn"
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

  // Filter cinemas based on selected area and search query
  useEffect(() => {
    let filtered = cinemas;

    // Filter by selected area
    if (selectedArea) {
      filtered = filtered.filter(cinema => cinema.region === selectedArea);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(cinema =>
        cinema.title.toLowerCase().includes(query) ||
        cinema.address.toLowerCase().includes(query)
      );
    }

    setFilteredCinemas(filtered);
  }, [cinemas, selectedArea, searchQuery]);

  const handleCinemaSelect = (cinema) => {
    setSelectedCinema(cinema);
  };

  const handleBack = () => {
    navigate(-1);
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
                <h3 className="font-bold text-lg mb-2">Thông tin rạp</h3>
                <div className="space-y-2">
                  <p className="text-gray-300">
                    <span className="font-semibold">Khu vực:</span> {cinema.region}
                  </p>
                  <p className="text-gray-300">
                    <span className="font-semibold">Địa chỉ:</span> {cinema.address}
                  </p>
                  <div>
                    <h4 className="font-semibold mb-1">Loại màn hình:</h4>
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
                  <h4 className="font-semibold mb-2">Đang chiếu:</h4>
                  <p className="text-sm text-gray-400">Vui lòng truy cập website hoặc app của rạp để xem lịch chiếu.</p>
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

            <div className="mt-6">
              <h3 className="font-bold text-lg mb-2">Tiện ích</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {['WiFi miễn phí', 'Khu vực chờ thoải mái', 'Quầy bán đồ ăn', 'Toilet sạch sẽ', 'Bãi đậu xe', 'Giữ đồ'].map((amenity, idx) => (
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

  // Loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center mb-4">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-400 hover:text-white mr-4"
          >
            <ArrowLeft className="mr-2" />
            Quay lại
          </button>
          <h1 className="text-3xl font-bold">Chọn rạp chiếu phim</h1>
        </div>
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
        <div className="flex items-center mb-4">
          <button
            onClick={handleBack}
            className="flex items-center text-gray-400 hover:text-white mr-4"
          >
            <ArrowLeft className="mr-2" />
            Quay lại
          </button>
          <h1 className="text-3xl font-bold">Chọn rạp chiếu phim</h1>
        </div>
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-red-700 rounded-full flex items-center justify-center mb-4">
            <X className="text-white text-xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Lỗi khi tải dữ liệu rạp</h3>
          <p className="text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-full text-sm"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8  ">
      {/* Header */}
      <div className="flex items-center mb-6 text-center">
        {/* <button
          onClick={handleBack}
          className="flex items-center text-gray-400 hover:text-white mr-4"
        >
          <ArrowLeft className="mr-2" />
          Quay lại
        </button> */}
        <div>
          <h1 className="text-3xl font-bold mb-5">Chọn rạp chiếu phim</h1>
          {selectedArea && (
            <p className="text-gray-400 mt-1 text-center">Khu vực: <span className="text-red-500 font-semibold">{selectedArea}</span></p>
          )}
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm rạp chiếu phim..."
            className="w-full bg-gray-700 border border-gray-600 rounded py-2 pl-3 pr-10 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <div className="absolute right-3 top-2 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Cinema Results */}
      <div className="mb-4">
        <p className="text-gray-400">
          Tìm thấy <span className="text-red-500 font-semibold">{filteredCinemas.length}</span> rạp chiếu phim
          {selectedArea && ` tại ${selectedArea}`}
        </p>
      </div>

      {/* Cinema Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCinemas.map(cinema => (
          <div
            key={cinema.id}
            className="bg-gray-800 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleCinemaSelect(cinema)}
          >
            <img
              src={cinema.image}
              alt={cinema.alt}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1">{cinema.title}</h3>
              <p className="text-gray-400 text-sm mb-2">{cinema.address}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {cinema.features.map((feature, idx) => (
                  <span key={idx} className="bg-gray-700 px-2 py-1 rounded text-xs">
                    {feature}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">
                  {cinema.region}
                </span>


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
        ))}
      </div>

      {/* No Results */}
      {filteredCinemas.length === 0 && !loading && (
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mb-4">
            <X className="text-gray-500 text-xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Không tìm thấy rạp chiếu phim</h3>
          <p className="text-gray-400 mb-4">
            {searchQuery 
              ? `Không có rạp nào phù hợp với từ khóa "${searchQuery}"`
              : `Không có rạp nào tại khu vực ${selectedArea}`
            }
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-full text-sm"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}

      {/* Cinema Details Modal */}
      {selectedCinema && (
        <CinemaDetailsModal
          cinema={selectedCinema}
          onClose={() => setSelectedCinema(null)}
        />
      )}
    </div>
  );
};

export default SelectCinemas;