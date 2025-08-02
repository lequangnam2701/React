import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ChairIcon from '@mui/icons-material/Chair';
import { bookingService } from "../../../services/api";

const seatPrices = {
  standard: 50000,
  premium: 65000,    
  vip: 75000,
  couple: 100000,
  wheelchair: 50000,
};

const formatPrice = (price) => {
  return price.toLocaleString("vi-VN") + " VND";
};

export default function SeatSelection({ movie, showtime }) {
  const [seats, setSeats] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [movieDetails, setMovieDetails] = useState(movie);
  const [currentShowtime, setCurrentShowtime] = useState(showtime);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
   const checkShowtime = () => {
     if (showtime) {
        console.log("Showtime from props:", showtime);
        setCurrentShowtime(showtime);
        return showtime;
      } else if (location.state && location.state.showtime) {
       console.log("Showtime from location:", location.state.showtime);
        setCurrentShowtime(location.state.showtime);
        return location.state.showtime;
      } else {
        console.warn("Không tìm thấy thông tin suất chiếu!");
        return null;
      }
    };
    
    const currentShowtimeData = checkShowtime();
    
    setMovieDetails(prevDetails => ({
      ...prevDetails,
      showtime: currentShowtime
    }));
    
    const fetchSeats = async () => {
      try {
        setLoading(true);
        
        let showtimeId = 1;
        
        if (currentShowtimeData) {
          console.log("Current showtime data structure:", JSON.stringify(currentShowtimeData));
          
          if (typeof currentShowtimeData === 'object') {
            if (currentShowtimeData.id && (typeof currentShowtimeData.id === 'number' || /^\d+$/.test(currentShowtimeData.id))) {
              showtimeId = currentShowtimeData.id;
              console.log(`Found ID in showtime object: ${showtimeId}`);
            } else if (currentShowtimeData.showingTimeId) {
              showtimeId = currentShowtimeData.showingTimeId;
              console.log(`Found showingTimeId in object: ${showtimeId}`);
            } else {
              console.warn("Showtime object doesn't contain a valid numeric ID");
            }
          } else if (typeof currentShowtimeData === 'number' || (typeof currentShowtimeData === 'string' && /^\d+$/.test(currentShowtimeData))) {
            showtimeId = currentShowtimeData;
            console.log(`Showtime is already a simple ID: ${showtimeId}`);
          } else {
            console.warn(`Unable to extract numeric ID from showtime: ${currentShowtimeData}`);
          }
        } else {
          console.warn("No showtime data available, using default ID 1");
        }
        
        console.log(`Making API call with extracted showtime ID: ${showtimeId}`);
        const data = await bookingService.getAllSeats(showtimeId);
        
        setSeats(data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching seats:", err);
        setError("Không thể tải danh sách ghế. Vui lòng thử lại sau.");
        setLoading(false);
      }
    };
    
    fetchSeats();
    
    console.log("Movie details updated with showtime:", movie, currentShowtime);
  }, [movie, showtime, location.state]);

  // Helper function để mapping seatTypeName thành category chuẩn
  const getSeatCategory = (seatTypeName) => {
  if (!seatTypeName) return 'standard';
  
  const typeName = seatTypeName.toLowerCase();
  
  if (typeName.includes('vip') || typeName.includes('recliner')) {
    return 'vip';
  } else if (typeName.includes('love') || typeName.includes('couple') || typeName.includes('đôi')) {
    return 'couple';
  } else if (typeName.includes('premium') || typeName.includes('cao cấp')) {
    return 'premium';
  } else if (typeName.includes('wheelchair') || typeName.includes('khuyết tật')) {
    return 'wheelchair';
  } else {
    return 'standard';
  }
};

  const rows = {};
  seats.forEach(seat => {
    if (!seat) {
      console.warn("Found an undefined or null seat");
      return;
    }
    
    const seatIdentifier = seat.seatLocation || seat.id || seat.seatId?.toString();
    
    if (!seatIdentifier) {
      console.warn("Found a seat without any identifier:", seat);
      return;
    }
    
    const row = seatIdentifier.charAt(0);
    if (!rows[row]) rows[row] = [];
    
    const seatCategory = getSeatCategory(seat.seatTypeName);
    
    const standardizedSeat = {
      id: seatIdentifier,
      type: seatCategory, 
      status: seat.available === false ? "booked" : (seat.status || "available"),
      seatId: seat.seatId,
      seatTypeName: seat.seatTypeName,
      originalType: seat.seatTypeName,
      ...seat
    };    
    rows[row].push(standardizedSeat);
  });

  const handleSeatClick = (clickedSeat) => {
    if (clickedSeat.status === "booked" || clickedSeat.available === false) return;
    if (clickedSeat.type === "walkway") return;

    const isSelected = selectedSeats.find((seat) => seat.id === clickedSeat.id);
    if (isSelected) {
      setSelectedSeats(selectedSeats.filter((seat) => seat.id !== clickedSeat.id));
    } else {
      setSelectedSeats([...selectedSeats, clickedSeat]);
    }
  };

  const getSeatColor = (seat) => {
    if (seat.type === "walkway") return "text-yellow-500";
    if (seat.status === "booked" || seat.available === false) return "text-gray-400";
    if (selectedSeats.some((s) => s.id === seat.id)) return "text-blue-400";
    
    
    switch (seat.type) {
      case 'vip':
        return "text-red-500";
      case 'couple':
        return "text-purple-500";
      case 'premium':
        return "text-orange-500"; 
      case 'wheelchair':
        return "text-cyan-500"; 
      default:
        return "text-green-500"; 
    }
  };

 // Cập nhật phần tính totalPrice để debug
const totalPrice = selectedSeats.reduce((acc, seat) => {
  const seatPrice = seatPrices[seat.type] || seatPrices.standard;
  console.log(`Seat ${seat.id}: type=${seat.type}, price=${seatPrice}`);
  return acc + seatPrice;
}, 0);


  const handleNext = () => {
  const token = localStorage.getItem("token");
  if (!token) {
    alert("Bạn cần đăng nhập để tiếp tục!");
    navigate("/login");
    return;
  }
 
  if (selectedSeats.length === 0) {
    alert("Vui lòng chọn ít nhất 1 ghế trước khi tiếp tục!");
    return;
  }
  
  if (!currentShowtime) {
    alert("Không tìm thấy thông tin suất chiếu. Vui lòng thử lại!");
    return;
  }

  const selectedSeatIds = selectedSeats
    .map(seat => seat.seatId || seat.id)
    .filter(id => id !== undefined && id !== null);
  
  console.log("Selected seat IDs:", selectedSeatIds);
  console.log("Total calculated price:", totalPrice);
  
  // Thêm thông tin giá vào mỗi ghế
  const seatsWithPrice = selectedSeats.map(seat => ({
    ...seat,
    price: seatPrices[seat.type] || seatPrices.standard
  }));


      // Mapping loại ghế thành ticket type quantities
  const ticketTypeQuantities = {};
  selectedSeats.forEach(seat => {
    console.log(`Seat: ${seat.id}, Type: ${seat.type}, Price: ${seatPrices[seat.type] || seatPrices.standard}`);
    let typeId;

    switch(seat.type) {
      case 'standard':
        typeId = 1;
        break;
      case 'premium':
        typeId = 2;
        break;
      case 'vip':
        typeId = 3;
        break;
      case 'couple':
        typeId = 4;
        break;
      case 'wheelchair':
        typeId = 5;
        break;
      default:
        typeId = 1; // Default to standard
    }

    if (typeId !== undefined) {
      ticketTypeQuantities[typeId] = (ticketTypeQuantities[typeId] || 0) + 1;
    }
  });

  const bookingData = {
    "ticketTypeQuantities": ticketTypeQuantities,
    "seatIds": selectedSeatIds,
    "snackQuantities": {}
  };
  localStorage.setItem('selectedShowtime', JSON.stringify(currentShowtime));
  navigate("/menu_staffBooking", { 
    state: { 
      selectedSeats: seatsWithPrice,
      totalPrice, 
      movie: movieDetails,
      showtime: currentShowtime, // Đảm bảo showtime có đầy đủ data
      bookingData: {
        ...bookingData,
        showtimeId: currentShowtime.id // Thêm showtimeId vào bookingData
      }
    } 
  });
};
  
  if (loading) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white mx-auto"></div>
          <p className="mt-4">Đang tải danh sách ghế...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#1C1C1C] text-white flex items-center justify-center">
        <div className="text-center bg-gray-800 p-6 rounded-lg max-w-md">
          <p className="text-red-500 text-xl mb-4">{error}</p>
          <button 
            className="bg-red-400 px-4 py-2 text-white font-semibold rounded-2xl"
            onClick={() => window.location.reload()}
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }
  
  const hasValidSeats = seats && seats.length > 0 && Object.keys(rows).length > 0;

  return (
    <div className="min-h-screen bg-[#1C1C1C] text-white p-4 pt-10">
      {currentShowtime && (
        <div className="text-center mb-4 bg-gray-800 rounded-lg p-3 max-w-lg mx-auto">
          <h2 className="text-xl font-bold mb-2">Thông tin suất chiếu</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-gray-700 px-3 py-1 rounded">
              <span className="font-bold">Ngày: </span>
              <span>{currentShowtime.date || "N/A"}</span>
            </div>
            <div className="bg-gray-700 px-3 py-1 rounded">
              <span className="font-bold">Giờ: </span>
              <span>{currentShowtime.time || "N/A"}</span>
            </div>
            <div className="bg-gray-700 px-3 py-1 rounded">
              <span className="font-bold">Phòng: </span>
              <span>{currentShowtime.room || "N/A"}</span>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mb-6"> 
        <div className="inline-block text-gray-200 px-4 py-2 rounded flex items-center justify-center space-x-2">
          <img 
            src="/src/assets/images/screen.png" 
            alt="Màn hình" 
            className="w-full h-auto"  
          />
        </div>
      </div>
      
      <div className="max-w-3xl mx-auto space-y-4">
        {hasValidSeats ? (
          Object.keys(rows)
            .sort()
            .map((rowLetter) => (
              <div key={rowLetter} className="flex items-center">
                <div className="w-10 flex-shrink-0 flex items-center justify-center">
                  <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                </div>
                <div className="grid grid-cols-8 gap-2 flex-grow">
                  {rows[rowLetter]
                    .sort((a, b) => {
                     
                      const numA = parseInt(a.id.substring(1));
                      const numB = parseInt(b.id.substring(1));
                      return numA - numB;
                    })
                    .map((seat) => (
                      <button
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        className="flex items-center justify-center p-2"
                        title={`${seat.seatTypeName} - ${seatPrices[seat.type] ? formatPrice(seatPrices[seat.type]) : 'N/A'}`}
                      >
                        <div className="relative">
                          <ChairIcon style={{ fontSize: 50 }} className={`${getSeatColor(seat)}`} />
                          <p className="absolute top-2 left-3 text-xs text-white font-bold">{seat.id}</p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            ))
        ) : (
          <div className="text-center py-8">
            <p className="text-yellow-400">Không có ghế nào được tìm thấy hoặc dữ liệu ghế không đúng định dạng.</p>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <h2 className="text-xl font-semibold mb-2">Danh sách ghế đã chọn</h2>
        {selectedSeats.length === 0 ? (
          <p className="text-gray-400">Bạn chưa chọn ghế nào</p>
        ) : (
          <>
            <p className="text-red-500">
              {selectedSeats.map((s) => `${s.id} (${s.seatTypeName})`).join(", ")}
            </p>
            <p className="mt-2">
              Tổng tiền: <span className="font-bold">{formatPrice(totalPrice)}</span>
            </p>
          </>
        )}
      </div>

      <div className="mt-6 flex flex-col items-center">
        <h3 className="text-lg font-semibold mb-2">Chú thích màu sắc & Giá</h3>
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-green-500" />
            <span>Ghế thường ({formatPrice(seatPrices.standard)})</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-orange-500" />
            <span>Ghế Premium ({formatPrice(seatPrices.premium)})</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-red-500" />
            <span>Ghế VIP ({formatPrice(seatPrices.vip)})</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-purple-500" />
            <span>Ghế đôi ({formatPrice(seatPrices.couple)})</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-cyan-500" />
            <span>Ghế người khuyết tật ({formatPrice(seatPrices.wheelchair)})</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-gray-400" />
            <span>Ghế đã bán</span>
          </div>
          <div className="flex items-center space-x-2">
            <ChairIcon className="text-blue-400" />
            <span>Ghế đang chọn</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
            <span>Lối đi</span>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          className="bg-red-400 px-4 py-2 text-white font-semibold rounded-2xl"
          onClick={handleNext}
        >
          Tiếp theo  
        </button>
      </div>
    </div>
  );
}