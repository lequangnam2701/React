import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Coffee, Pizza, ChevronRight, Calendar, Clock, Map, TicketIcon } from 'lucide-react';
// import { bookingService } from "../../../services/api";
import Layout_Staff from '../components/layout'
import CountdownTimer from './CountdownTimer ';


const seatPrices = {
  standard: 50000,
  premium: 65000,
  vip: 75000,
  couple: 100000,
  wheelchair: 50000,
};

const seatTypeLabels = {
  standard: 'Thường',
  premium: 'Cao cấp',
  vip: 'VIP',
  couple: 'Đôi',
  wheelchair: 'Xe lăn'
};

export default function Summary() {
  const location = useLocation();
  const navigate = useNavigate();
  const [summaryData, setSummaryData] = useState({
    selectedSeats: [],
    seatTotal: 0,
    selectedDrinks: [],
    selectedSnacks: [],
    foodTotal: 0,
    movie: null,
    showtime: null
  });
  const [paymentMethod, setPaymentMethod] = useState('vnpay');
  // const [isProcessing, setIsProcessing] = useState(false);

  const handleExpire = () => {
    alert("⏰ Hết giờ!");
    navigate('/');
    // hoặc chuyển trang, tắt nút, v.v.
  };

  // Cập nhật useEffect để tính lại giá chính xác
  useEffect(() => {
    if (location.state) {
      const {
        selectedSeats = [],
        selectedDrinks = [],
        selectedSnacks = [],
        movie = null,
        showtime = null
      } = location.state;

      // Tính lại giá từ ghế đã chọn để đảm bảo chính xác
      const recalculatedSeatTotal = selectedSeats.reduce((acc, seat) => {
        const seatPrice = seat.price || seatPrices[seat.type] || seatPrices.standard;
        console.log(`Recalculating seat ${seat.id}: type=${seat.type}, price=${seatPrice}`);
        return acc + seatPrice;
      }, 0);

      // Tính tổng giá đồ ăn/uống
      const foodTotal = [...selectedDrinks, ...selectedSnacks].reduce((acc, item) => {
        let itemPrice = 0;
        if (typeof item.price === 'string') {
          itemPrice = parseFloat(item.price.replace(/[^\d]/g, '') || '0');
        } else {
          itemPrice = Number(item.price) || 0;
        }
        return acc + itemPrice * (item.quantity || 1);
      }, 0);

      console.log('Recalculated seat total:', recalculatedSeatTotal);
      console.log('Food total:', foodTotal);

      setSummaryData({
        selectedSeats,
        seatTotal: recalculatedSeatTotal,
        selectedDrinks,
        selectedSnacks,
        foodTotal,
        movie,
        showtime
      });
    }
  }, [location.state]);

  // const createBooking = async () => {
  //   try {
  //     setIsProcessing(true);

  //     // Validate and prepare showtime information - FIX HERE
  //     let showtimeId = null;

  //     console.log("Debug showtime data:", summaryData.showtime);
  //     console.log("Debug movie data:", summaryData.movie);

  //     // Thử lấy showtimeId từ nhiều nguồn khác nhau
  //     if (summaryData.showtime?.id) {
  //       showtimeId = summaryData.showtime.id;
  //       console.log("Found showtimeId from showtime.id:", showtimeId);
  //     } else if (summaryData.movie?.showtimeId) {
  //       showtimeId = summaryData.movie.showtimeId;
  //       console.log("Found showtimeId from movie.showtimeId:", showtimeId);
  //     } else if (summaryData.movie?.showingTimeId) {
  //       showtimeId = summaryData.movie.showingTimeId;
  //       console.log("Found showtimeId from movie.showingTimeId:", showtimeId);
  //     } else if (location.state?.bookingData?.showtimeId) {
  //       showtimeId = location.state.bookingData.showtimeId;
  //       console.log("Found showtimeId from bookingData:", showtimeId);
  //     }

  //     // Nếu vẫn không tìm thấy, thử lấy từ localStorage hoặc các nguồn khác
  //     if (!showtimeId) {
  //       const storedShowtime = localStorage.getItem('selectedShowtime');
  //       if (storedShowtime) {
  //         try {
  //           const parsedShowtime = JSON.parse(storedShowtime);
  //           showtimeId = parsedShowtime.id;
  //           console.log("Found showtimeId from localStorage:", showtimeId);
  //         } catch (e) {
  //           console.error("Error parsing stored showtime:", e);
  //         }
  //       }
  //     }

  //     if (!showtimeId) {
  //       console.error("All showtime sources:");
  //       console.error("- summaryData.showtime:", summaryData.showtime);
  //       console.error("- summaryData.movie:", summaryData.movie);
  //       console.error("- location.state:", location.state);
  //       throw new Error("Không tìm thấy thông tin suất chiếu. Vui lòng quay lại và chọn suất chiếu.");
  //     }

  //     // Validate seats
  //     if (!summaryData.selectedSeats || summaryData.selectedSeats.length === 0) {
  //       throw new Error("Vui lòng chọn ghế trước khi đặt vé.");
  //     }

  //     // Generate ticketTypeQuantities from selected seats
  //     const ticketTypeQuantities = {};
  //     summaryData.selectedSeats.forEach(seat => {
  //       let typeId;
        
  //       // Map seat type to ticket type ID
  //       switch(seat.type) {
  //         case 'standard':
  //           typeId = 1;
  //           break;
  //         case 'premium':
  //           typeId = 2;
  //           break;
  //         case 'vip':
  //           typeId = 3;
  //           break;
  //         case 'couple':
  //           typeId = 4;
  //           break;
  //         case 'wheelchair':
  //           typeId = 5;
  //           break;
  //         default:
  //           typeId = 1; // Default to standard
  //       }
        
  //       ticketTypeQuantities[typeId] = (ticketTypeQuantities[typeId] || 0) + 1;
  //     });

  //     const selectedSeatIds = summaryData.selectedSeats
  //       .map(seat => seat.seatId || seat.id)
  //       .filter(id => id !== undefined && id !== null);

  //     const snackQuantities = {};
      
  //     // Process selected drinks
  //     summaryData.selectedDrinks.forEach(drink => {
  //       if (drink && drink.id) {
  //         snackQuantities[Number(drink.id)] = drink.quantity || 1;
  //       }
  //     });
      
  //     // Process selected snacks
  //     summaryData.selectedSnacks.forEach(snack => {
  //       if (snack && snack.id) {
  //         snackQuantities[Number(snack.id)] = snack.quantity || 1;
  //       }
  //     });

  //     const bookingData = {
  //       ticketTypeQuantities,
  //       seatIds: selectedSeatIds,
  //       snackQuantities
  //     };

  //     console.log("Final booking data:", {
  //       showtimeId,
  //       bookingData
  //     });

  //     // Check if user is logged in
  //     const userToken = localStorage.getItem('token');
  //     let response;

  //     if (userToken) {
  //       // User booking
  //       response = await bookingService.createUserBooking(
  //         showtimeId,
  //         bookingData
  //       );
  //     } else {
  //       const guestName = localStorage.getItem('guestName') || 'Khách';
  //       const guestEmail = localStorage.getItem('guestEmail') || 'guest@example.com';

  //       response = await bookingService.createGuestBooking(
  //         guestName,
  //         guestEmail,
  //         showtimeId,
  //         bookingData
  //       );
  //     }

  //     return response.data.bookingId;
  //   } catch (error) {
  //     console.error("Error creating booking:", error);
  //     const errorMessage = error.response?.data?.message || error.message || "Có lỗi xảy ra khi tạo đơn đặt vé";
  //     alert(errorMessage);
  //     return null;
  //   } finally {
  //     setIsProcessing(false);
  //   }
  // };

  const formatPrice = (price) => {
    return price.toLocaleString("vi-VN") + " VND";
  };

  const grandTotal = summaryData.seatTotal + summaryData.foodTotal;

  // const handleVNPayPayment = async (bookingId) => {
  //   try {
  //     setIsProcessing(true);

  //     // Prepare payment data for VNPay
  //     const paymentData = {
  //       amount: grandTotal,
  //       orderInfo: `Thanh toán vé xem phim: ${summaryData.movie?.title || 'Movie Ticket'}`,
  //       returnUrl: `${window.location.origin}/payment-result`,
  //       language: 'vn'
  //     };

  //     console.log("📤 paymentData gửi sang VNPay:", paymentData);

  //     const response = await bookingService.createVNPayUrl(bookingId, paymentData);
  //     console.log(">>> Grand total gửi VNPay:", grandTotal);

  //     if (response.data && response.data.paymentUrl) {
  //       // Save booking ID to localStorage for reference after payment
  //       localStorage.setItem("pendingBookingId", bookingId);

  //       // Redirect to VNPay payment page
  //       window.location.href = response.data.paymentUrl;
  //     } else {
  //       throw new Error("Không nhận được URL thanh toán từ VNPay");
  //     }
  //   } catch (error) {
  //     console.error("Error creating VNPay payment:", error);
  //     alert("Có lỗi xảy ra khi tạo thanh toán VNPay: " + (error.response?.data?.message || error.message));
  //   } finally {
  //     setIsProcessing(false);
  //   }
  // };

  // const handleDirectPayment = async (bookingId) => {
  //   try {
  //     setIsProcessing(true);

  //     // Process direct payment (cash, etc.)
  //     const paymentData = {
  //       amount: grandTotal,
  //       method: 'CASH',
  //       status: 'PAID'
  //     };

  //     await bookingService.processDirectPayment(bookingId, paymentData);

  //     // Save vào localStorage
  //     const ticketData = {
  //       movie: summaryData.movie,
  //       seats: summaryData.selectedSeats,
  //       food: [...summaryData.selectedDrinks, ...summaryData.selectedSnacks],
  //       totalAmount: grandTotal,
  //       bookingDate: new Date().toISOString(),
  //       bookingId: bookingId
  //     };

  //     localStorage.setItem("lastBooking", JSON.stringify(ticketData));

  //     alert("Cảm ơn bạn đã đặt vé. Thanh toán thành công!");
  //     navigate("/");
  //   } catch (error) {
  //     console.error("Error processing direct payment:", error);
  //     alert("Có lỗi xảy ra khi xử lý thanh toán: " + (error.response?.data?.message || error.message));
  //   } finally {
  //     setIsProcessing(false);
  //   }
  // };

  // const handlePayment = async () => {
  //   // Kiểm tra dữ liệu ghế trước khi thanh toán
  //   if (!summaryData.selectedSeats || summaryData.selectedSeats.length === 0) {
  //     alert("Không tìm thấy thông tin ghế! Vui lòng quay lại chọn ghế.");
  //     navigate(-2);
  //     return;
  //   }

  //   // Create booking first to get booking ID
  //   const newBookingId = await createBooking();

  //   if (!newBookingId) {
  //     return; // Error already handled in createBooking
  //   }

  //   // Process payment based on selected method
  //   if (paymentMethod === 'vnpay') {
  //     await handleVNPayPayment(newBookingId);
  //   } else {
  //     await handleDirectPayment(newBookingId);
  //   }
  // };

  const handlePrintTicket = () => {
    navigate("/print_ticket");
  };

  return (
    <Layout_Staff>
      <div className="min-h-screen  py-8">
        <div className="max-w-4xl mx-auto bg-[#C0C0C0] rounded-lg shadow-md">

          <div className="border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-lg text-white p-6">
            <h1 className="text-2xl font-bold">Xác nhận đặt vé và thanh toán</h1>
            <p className="mt-2 opacity-90">Vui lòng kiểm tra thông tin trước khi thanh toán</p>
          </div>

          <div className="p-6">

            {/* {summaryData.movie && (
              <div className="mb-8 pb-6 border-b border-gray-200">
                <h2 className="text-xl text-black font-semibold mb-4 flex items-center">
                  <TicketIcon size={20} className="mr-2" />
                  Thông tin phim
                </h2>
                <div className="flex flex-col md:flex-row gap-4 ">
                  <div className="w-full md:w-24 h-36 bg-white rounded overflow-hidden flex-shrink-0">
                    {summaryData.movie.poster && (
                      <img
                        src={summaryData.movie.poster}
                        alt={summaryData.movie.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="flex-1 ">
                    <h3 className="text-lg font-semibold">{summaryData.movie.title}</h3>
                    <div className="mt-2 space-y-2 text-sm text-gray-600">
                      <p className="flex items-center">
                        <Calendar size={16} className="mr-2" />
                        {summaryData.showtime?.date || summaryData.movie.date || ""}
                      </p>
                      <p className="flex items-center">
                        <Clock size={16} className="mr-2" />
                        {summaryData.showtime?.time || summaryData.movie.time || ""}
                      </p>
                      <p className="flex items-center">
                        <Map size={16} className="mr-2" />
                        {summaryData.movie.cinema || ""}
                      </p>
                    </div>
                    {summaryData.movie.runtime && (
                      <p className="mt-2 text-sm">
                        <span className="font-medium">Thời lượng:</span> {summaryData.movie.runtime} phút
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )} */}

            <div className="mb-8 pb-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-black">Thông tin ghế đã chọn</h2>
              <CountdownTimer onExpire={handleExpire} />
              {summaryData.selectedSeats && summaryData.selectedSeats.length > 0 ? (
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {summaryData.selectedSeats.map((seat) => {
                      const seatPrice = seat.price || seatPrices[seat.type] || seatPrices.standard;
                      return (
                        <div key={seat.id} className="bg-blue-100 text-blue-800 rounded-lg p-3 flex flex-col items-center">
                          <span className="text-lg font-bold">{seat.id}</span>
                          <span className="text-sm mt-1 capitalize">
                            {seat.type in seatTypeLabels ? `Ghế ${seatTypeLabels[seat.type].toLowerCase()}` : seat.type}
                          </span>
                          <span className="text-xs mt-1 font-semibold">
                            {seatPrice.toLocaleString("vi-VN")} VND
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-lg text-black">
                    <span className="font-medium">Tổng tiền ghế:</span>
                    <span className="font-bold text-blue-700">{formatPrice(summaryData.seatTotal)}</span>
                  </div>
                </div>
              ) : (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg">
                  <p className="font-medium">Không tìm thấy thông tin ghế!</p>
                  <p className="text-sm mt-1">Vui lòng quay lại trang chọn ghế.</p>
                  <button
                    onClick={() => navigate(-2)}
                    className="mt-2 px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                  >
                    Quay lại chọn ghế
                  </button>
                </div>
              )}
            </div>

            <div className="mb-8 pb-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-black">Đồ ăn & Đồ uống</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium flex items-center mb-3 text-black">
                    <Coffee size={18} className="mr-2 text-green-600" />
                    Đồ uống
                  </h3>
                  {summaryData.selectedDrinks.length > 0 ? (
                    <ul className="space-y-2">
                      {summaryData.selectedDrinks.map((drink) => (
                        <li key={drink.id} className="flex justify-between text-black">
                          <span>{drink.name}</span>
                          <span>{drink.price}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 italic">Không có đồ uống nào được chọn</p>
                  )}
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-medium flex items-center mb-3 text-black">
                    <Pizza size={18} className="mr-2 text-orange-600" />
                    Đồ ăn nhẹ
                  </h3>
                  {summaryData.selectedSnacks.length > 0 ? (
                    <ul className="space-y-2">
                      {summaryData.selectedSnacks.map((snack) => (
                        <li key={snack.id} className="flex justify-between text-black">
                          <span>{snack.name}</span>
                          <span>{snack.price}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-500 italic">Không có đồ ăn nào được chọn</p>
                  )}
                </div>
              </div>
              {(summaryData.selectedDrinks.length > 0 || summaryData.selectedSnacks.length > 0) && (
                <div className="mt-4 flex justify-between">
                  <span className="font-medium text-black">Tổng tiền đồ ăn & đồ uống:</span>
                  <span className="font-bold text-green-700">{formatPrice(summaryData.foodTotal)}</span>
                </div>
              )}
            </div>

            <div className="bg-gray-100 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 text-black">Tổng thanh toán</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-gray-200 pb-2 text-black">
                  <span className="text-gray-700">Ghế ({summaryData.selectedSeats?.length || 0}):</span>
                  <span className="font-medium">{formatPrice(summaryData.seatTotal)}</span>
                </div>
                <div className="flex justify-between items-center border-b border-gray-200 pb-2 text-black">
                  <span className="text-gray-700">Đồ ăn & Đồ uống:</span>
                  <span className="font-medium">{formatPrice(summaryData.foodTotal)}</span>
                </div>
                <div className="pt-2 mt-2 flex justify-between font-bold text-lg text-black">
                  <span>Tổng cộng:</span>
                  <span className="text-xl text-red-600">{formatPrice(grandTotal)}</span>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="mt-6 border-t border-gray-200 pt-4">
                <h3 className="font-medium text-black mb-3">Phương thức thanh toán</h3>
                <div className="flex flex-col space-y-3">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="vnpay"
                      checked={paymentMethod === 'vnpay'}
                      onChange={() => setPaymentMethod('vnpay')}
                      className="form-radio h-5 w-5 text-red-600"
                    />
                    <div className="flex items-center">
                      <span className="text-gray-800">Thanh toán tiền mặt</span>
                      <img
                        src="/images/vnpay-logo.png"
                        alt="VNPay"
                        className="h-8 ml-2"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                    </div>
                  </label>

                  {/* <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                      className="form-radio h-5 w-5 text-red-600"
                    />
                    <span className="text-gray-800">Tiền mặt tại quầy</span>
                  </label> */}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row justify-end space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => navigate(-1)}
                className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition flex items-center justify-center"
                // disabled={isProcessing}
              >
                Quay lại
              </button>
              <button
                onClick={handlePrintTicket}
                // disabled={isProcessing}
                className={`px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center 
                  }`}
              >
                {/* {isProcessing ? (
                  <span className="flex items-center">
                    <span className="animate-spin mr-2">⏳</span>
                    Đang xử lý...
                  </span>
                ) : (
                  <> */}
                    <span>Thanh toán ngay</span>
                    <ChevronRight size={16} className="ml-1" />
                  {/* </>
                )} */}
              </button>
            </div>
          </div>
        </div>

        {/* <div className="max-w-4xl mx-auto mt-4 text-center text-sm text-white px-4">
          <p>Bằng cách tiếp tục, bạn đồng ý với điều khoản sử dụng và chính sách bảo mật của chúng tôi.</p>
        </div> */}
      </div>
    </Layout_Staff>
    
  );
}