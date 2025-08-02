import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Coffee, Beer, IceCream, Pizza, Loader2 } from 'lucide-react';
import Layout_Staff from '../components/layout' 
import CountdownTimer from './CountdownTimer ';


const API_BASE_URL = 'http://localhost:8001/api';

// JWT Token management
const getAuthToken = () => {
  return localStorage.getItem('token') || sessionStorage.getItem('token');
};

const removeAuthToken = () => {
  localStorage.removeItem('authToken');
  sessionStorage.removeItem('authToken');
};

// API service functions with JWT authentication
const snackService = {
  // Get authentication headers
  getAuthHeaders: () => {
    const token = getAuthToken();
    console.log(token);
 
    return {
      'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
    };
  },

  // Get all snacks
  getAllSnacks: async () => {
    
    try {
      const response = await fetch(`${API_BASE_URL}/snacks`, {
        method: 'GET',
        headers: snackService.getAuthHeaders()
      });
      
      if (response.status === 401) {
        removeAuthToken();
        throw new Error('Authentication failed. Please login again.');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching snacks:', error);
      throw error;
    }
  },

  // Get snacks by type ID
  getSnacksByType: async (typeId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/snacks/by-type/${typeId}`, {
        method: 'GET',
        headers: snackService.getAuthHeaders()
      });
      
      if (response.status === 401) {
        removeAuthToken();
        throw new Error('Authentication failed. Please login again.');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching snacks by type:', error);
      throw error;
    }
  },

  
  searchSnacks: async (name) => {
    try {
      const response = await fetch(`${API_BASE_URL}/snacks/search?name=${encodeURIComponent(name)}`, {
        method: 'GET',
        headers: snackService.getAuthHeaders()
      });
      
      if (response.status === 401) {
        removeAuthToken();
        throw new Error('Authentication failed. Please login again.');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error searching snacks:', error);
      throw error;
    }
  },

 
  getSnacksByPriceRange: async (minPrice, maxPrice) => {
    try {
      const response = await fetch(`${API_BASE_URL}/snacks/price-range?minPrice=${minPrice}&maxPrice=${maxPrice}`, {
        method: 'GET',
        headers: snackService.getAuthHeaders()
      });
      
      if (response.status === 401) {
        removeAuthToken();
        throw new Error('Authentication failed. Please login again.');
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching snacks by price range:', error);
      throw error;
    }
  }
};

const formatPrice = (price) => {
  return price.toLocaleString("vi-VN") + "₫";
};

export default function Menu_staffBooking() {  
  const [selectedDrinks, setSelectedDrinks] = useState([]);
  const [selectedSnacks, setSelectedSnacks] = useState([]);
  const [drinks, setDrinks] = useState([]);
  const [snacks, setSnacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [authError, setAuthError] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  
  const { selectedSeats, totalPrice, movie } = location.state || {};

  const handleExpire = () => {
    alert("⏰ Hết giờ!");
    navigate('/');
    // hoặc chuyển trang, tắt nút, v.v.
  };


  useEffect(() => {
    const token = getAuthToken();
    if (!token) {
      setAuthError(true);
      setError('Bạn cần đăng nhập để xem menu.');
      setLoading(false);
      return;
    }
  }, []);

  // Fetch data from API on component mount
  useEffect(() => {
    if (authError) return;

    const fetchSnacksData = async () => {
      try {
        setLoading(true);
      const allSnacks = await snackService.getAllSnacks();
      const drinksData = allSnacks.filter(item => 
          item.snackTypeId === 1 || // Assuming drinks have typeId 1
          item.snackName.toLowerCase().includes('cà phê') ||
          item.snackName.toLowerCase().includes('trà') ||
          item.snackName.toLowerCase().includes('nước') ||
          item.snackName.toLowerCase().includes('sinh tố') ||
          item.snackName.toLowerCase().includes('soda') ||
          item.snackName.toLowerCase().includes('matcha')
        );
        
        const snacksData = allSnacks.filter(item => 
          item.snackTypeId === 2 || // Assuming food has typeId 2
          !drinksData.some(drink => drink.id === item.id)
        );
        
        setDrinks(drinksData);
        setSnacks(snacksData);
        
      } catch (err) {
        if (err.message.includes('Authentication failed')) {
          setAuthError(true);
          setError('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
       
          setTimeout(() => {
            navigate('/login');
          }, 2000);
        } else {
          setError('Không thể tải dữ liệu. Vui lòng thử lại sau.');
          console.error('Error fetching snacks:', err);
          
         
          const fallbackDrinks = [
            { id: 'd1', snackName: 'Cà phê đen', price: 25000, imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348' },
            { id: 'd2', snackName: 'Cà phê sữa', price: 30000, imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93' },
           
          ];
          
          const fallbackSnacks = [
            { id: 's1', snackName: 'Bánh mì que', price: 15000, imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff' },
            { id: 's2', snackName: 'Khoai tây chiên', price: 35000, imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5' },
           
          ];
          
          setDrinks(fallbackDrinks);
          setSnacks(fallbackSnacks);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSnacksData();
  }, [authError, navigate]);

  const toggleDrinkSelection = (drink) => {
    if (selectedDrinks.some(d => d.id === drink.id)) {
      setSelectedDrinks(selectedDrinks.filter(d => d.id !== drink.id));
    } else {
      setSelectedDrinks([...selectedDrinks, drink]);
    }
  };

  const toggleSnackSelection = (snack) => {
    if (selectedSnacks.some(s => s.id === snack.id)) {
      setSelectedSnacks(selectedSnacks.filter(s => s.id !== snack.id));
    } else {
      setSelectedSnacks([...selectedSnacks, snack]);
    }
  };

  const calculateTotal = () => {
    const drinksTotal = selectedDrinks.reduce((sum, drink) => sum + drink.price, 0);
    const snacksTotal = selectedSnacks.reduce((sum, snack) => sum + snack.price, 0);
    return formatPrice(drinksTotal + snacksTotal);
  };

  const handleNext = () => {
    navigate("/summary_staffBooking", {
      state: {
        selectedSeats,
        totalPrice,
        movie,
        selectedDrinks,
        selectedSnacks,
        total: calculateTotal()
      }
    });
  };

  const handleBack = () => {
    navigate(-1);
  };

  const getImageUrl = (item) => {
    if (item.imageUrl) {
     
      if (item.imageUrl.startsWith('http')) {
        return item.imageUrl;
      }
     
      return `${API_BASE_URL}/snacks/images/${item.imageUrl}`;
    }
    
    return "/src/assets/images/placeholder.png";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-white mx-auto mb-4" />
          <p className="text-white text-lg">Đang tải menu...</p>
        </div>
      </div>
    );
  }

  if (authError) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
         
          <button 
            onClick={handleBack}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            Quay lại
          </button>
        </div>
      </div>
    );
  }

  if (error && !authError) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <Layout_Staff>
      <div className="min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">Chọn đồ ăn & đồ uống</h1>
          
          {movie && (
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <h2 className="text-xl font-semibold text-gray-800">{movie.title}</h2>
              <CountdownTimer onExpire={handleExpire} />
              <div className="flex items-center text-sm text-gray-600 mt-2">
                <span className="mr-4">Suất chiếu: {movie.time || ""}</span>
                <span>Ghế: {selectedSeats?.map(seat => seat.id).join(", ")}</span>
              </div>
            </div>
          )}

          {drinks.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Coffee size={22} className="mr-2 text-blue-600" />
                Đồ uống
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {drinks.map((drink) => (
                  <div 
                    key={drink.id}
                    onClick={() => toggleDrinkSelection(drink)}
                    className={`rounded-lg border p-4 cursor-pointer transition-all ${
                      selectedDrinks.some(d => d.id === drink.id) 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="h-24 flex items-center justify-center mb-2">
                      <img 
                        src={getImageUrl(drink)} 
                        alt={drink.snackName} 
                        className="h-full object-contain"
                        onError={(e) => {
                          e.target.src = "/src/assets/images/placeholder.png";
                        }}
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-medium text-black">{drink.snackName}</h3>
                      <p className="text-blue-700 font-semibold mt-1">{formatPrice(drink.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {snacks.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Pizza size={22} className="mr-2 text-orange-600" />
                Đồ ăn
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {snacks.map((snack) => (
                  <div 
                    key={snack.id}
                    onClick={() => toggleSnackSelection(snack)}
                    className={`rounded-lg border p-4 cursor-pointer transition-all ${
                      selectedSnacks.some(s => s.id === snack.id) 
                        ? 'border-orange-500 bg-orange-50' 
                        : 'border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="h-24 flex items-center justify-center mb-2">
                      <img 
                        src={getImageUrl(snack)} 
                        alt={snack.snackName} 
                        className="h-full object-contain"
                        onError={(e) => {
                          e.target.src = "/src/assets/images/placeholder.png";
                        }}
                      />
                    </div>
                    <div className="text-center">
                      <h3 className="font-medium text-black">{snack.snackName}</h3>
                      <p className="text-orange-700 font-semibold mt-1">{formatPrice(snack.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-4 md:mb-0">
                {(selectedDrinks.length > 0 || selectedSnacks.length > 0) ? (
                  <div>
                    <p className="text-gray-700">
                      Đã chọn {selectedDrinks.length} đồ uống và {selectedSnacks.length} đồ ăn
                    </p>
                    <p className="text-xl font-bold text-orange-600 mt-1">
                      Tổng: {calculateTotal()}
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-500">Bạn chưa chọn đồ ăn hoặc đồ uống nào</p>
                )}
              </div>
              <div className="flex space-x-4">
                <button 
                  onClick={handleBack}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center"
                >
                  Quay lại
                </button>
                <button 
                  onClick={handleNext}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Tiếp theo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout_Staff>
    
  );
}