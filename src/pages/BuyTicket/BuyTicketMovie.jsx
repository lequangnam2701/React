import { useState, useEffect } from 'react';
import { useLocation, useNavigate  } from 'react-router-dom';
import SeatSelection from './SeatSelection';
import CountdownTimer from './CountdownTimer '; 

const BuyTicketMovie = () => {
  const location = useLocation();
  const movie = location.state?.movie;
  console.log(movie);

  const [trailerKey, setTrailerKey] = useState(null);
  const [boolRoom, setBoolRoom] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [selectedTime, setSelectedTime] = useState(""); 
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [loadingShowtimes, setLoadingShowtimes] = useState(false);
  const [availableDates, setAvailableDates] = useState([]);

  const navigate = useNavigate();
  const handleExpire = () => {
    alert("⏰ Hết giờ!");
    navigate('/');
    // hoặc chuyển trang, tắt nút, v.v.
  };

  // Fetch showtimes from API
  const fetchShowtimes = async () => {
    setLoadingShowtimes(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:8001/api/showing-times');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setShowtimes(data);
      
      // Extract unique dates and sort them
      const dates = [...new Set(data.map(showtime => {
        const date = new Date(showtime.dateTime);
        return date.toISOString().split('T')[0]; // Format: YYYY-MM-DD
      }))].sort();
      
      setAvailableDates(dates);
      
      // Set first available date as default
      if (dates.length > 0) {
        setSelectedDate(dates[0]);
      }
    } catch (error) {
      console.error("Error fetching showtimes:", error);
      setError(`Lỗi khi tải lịch chiếu: ${error.message}`);
    } finally {
      setLoadingShowtimes(false);
    }
  };

  useEffect(() => {
    fetchShowtimes();
  }, []);

  useEffect(() => {
    if (movie?.tmdbId) {
      getTrailer();
    }
  }, [movie]);

  const getTrailer = async () => {
    if (!movie?.tmdbId) {
      setError("Không có TMDB ID cho phim này");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const apiKey = import.meta.env.VITE_TMDB_API_KEY;
      const url = `https://api.themoviedb.org/3/movie/${movie.tmdbId}/videos?api_key=${apiKey}&language=vi-VN`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      let trailer = data.results?.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
      );
      
      if (!trailer) {
        const urlEn = `https://api.themoviedb.org/3/movie/${movie.tmdbId}/videos?api_key=${apiKey}&language=en-US`;
        const responseEn = await fetch(urlEn);
        const dataEn = await responseEn.json();
        
        trailer = dataEn.results?.find(
          (vid) => vid.type === "Trailer" && vid.site === "YouTube"
        );
      }
      
      if (trailer) {
        setTrailerKey(trailer.key);
      } else {
        setError("Không tìm thấy trailer cho phim này");
      }
    } catch (error) {
      console.error("Lỗi khi lấy trailer:", error);
      setError(`Lỗi khi lấy trailer: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  // Format date for display
  const formatDateForDisplay = (dateString) => {
    const date = new Date(dateString);
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const dayName = dayNames[date.getDay()];
    const day = date.getDate();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    
    return {
      day: day,
      month: month,
      dayName: dayName
    };
  };

  // Get showtimes for selected date and current movie
  const getShowtimesForSelectedDate = () => {
    if (!selectedDate || !movie) return [];
    
    return showtimes.filter(showtime => {
      const showtimeDate = new Date(showtime.dateTime).toISOString().split('T')[0];
      return showtimeDate === selectedDate && showtime.movieId === movie.id;
    });
  };

  // Handle showtime selection
  const handleSelectShowtime = (showtime) => {
    localStorage.setItem('countdownStart', new Date().toISOString());
    const selectedDateTime = new Date(showtime.dateTime);
    const timeString = selectedDateTime.toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    
    const showtimeData = {
      id: showtime.id,
      time: timeString,
      date: selectedDateTime.toLocaleDateString('vi-VN'),
      dateTime: showtime.dateTime,
      room: showtime.theatreNumber,
      theatreId: showtime.theatreId,
      movieTitle: showtime.movieTitle,
      featureNames: showtime.featureNames || [],
      availableSeats: 50 // Default value - should be fetched from seats API
    };

    console.log("Selected showtime:", showtimeData);
    
    setSelectedTime(timeString);
    setSelectedShowtime(showtimeData);
    setBoolRoom(true);
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setBoolRoom(false);
    setSelectedTime("");
    setSelectedShowtime(null);
  };

  return (
    <div className="flex flex-col">
      <div className="flex w-auto mt-10 ml-32 mr-32">
        {movie && (
          <>
            <img 
              src={movie.posterImage || movie.image || '/placeholder-movie.jpg'} 
              alt={movie.title} 
              className="w-80 rounded-2xl" 
            />
            <div className="flex flex-col pl-9 ">
              <h1 className="text-4xl text-red-400 pb-5 ">{movie.title}</h1>
              <h3 className="text-xl text-white pb-5">{movie.content}</h3>
              <div className="flex text-lg pt-12">
                <div className="flex flex-col pr-10">
                  <strong className='text-red-400 p-1 '>Director:</strong>
                  <strong className='text-red-400 p-1'>Genre:</strong>
                  <strong className='text-red-400 p-1'>Duration:</strong>
                  <strong className="text-red-400 p-1">Release Date:</strong>
                </div>
                <div className="flex flex-col">
                  <p className='p-1'>{movie.Director}</p>
                  <p className='p-1'>{movie.genre}</p>
                  <p className='p-1'>{movie.duration}</p>
                  <p className='p-1'>{new Date(movie.releaseDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="pt-6">
                <button 
                  onClick={getTrailer} 
                  disabled={loading}
                  className={`inline-block ${loading ? 'bg-gray-500' : 'bg-red-500 hover:bg-red-600'} text-white font-semibold py-2 px-4 rounded`}
                >
                  {loading ? 'Đang tải...' : 'trailer'}
                </button>
              </div>

              {/* Hiển thị lỗi nếu có */}
              {error && (
                <div className="text-red-500 mt-2">
                  {error}
                </div>
              )}

              {/* Hiển thị trailer nếu có */}
              {trailerKey && (
                <div className="pt-6">
                  <iframe
                    width="560"
                    height="315"
                    src={`https://www.youtube.com/embed/${trailerKey}`}
                    title="Trailer"
                    frameBorder="0"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Loading state for showtimes */}
      {loadingShowtimes && (
        <div className="flex justify-center mt-10">
          <p className="text-white">Đang tải lịch chiếu...</p>
        </div>
      )}

      {/* Select Date */}
      {!loadingShowtimes && availableDates.length > 0 && (
        <div className="flex w-auto mt-10 ml-32 mr-32 pt-5 pb-5 border-b-4 border-b-gray-400">
          {availableDates.map((date, index) => {
            const displayDate = formatDateForDisplay(date);
            return (
              <button
                onClick={() => handleDateSelect(date)}
                key={index}
                className={`pr-16 hover:text-red-400 ${selectedDate === date ? "text-red-400" : "text-white"}`}
              >
                <div className='flex'>
                  <p className='text-5xl'>{displayDate.day}</p>
                  <p className="text-3xl pt-3">/{displayDate.month}</p>
                  <p className="text-3xl pt-3">-{displayDate.dayName}</p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Select Showtime */}
      {!loadingShowtimes && selectedDate && (
        <div className="flex w-auto mt-10 ml-32 mr-32 pt-5">
          {getShowtimesForSelectedDate().map((showtime, index) => {
            const timeString = new Date(showtime.dateTime).toLocaleTimeString('vi-VN', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            });
            
            return (
              <div key={index} className="flex flex-col items-center mx-4">
                <button
                  onClick={() => handleSelectShowtime(showtime)}
                  className={`bg-red-400 text-white rounded-2xl px-4 py-2 mb-2 hover:bg-red-700 ${selectedTime === timeString ? 'bg-red-700' : ''}`}
                >
                  {timeString}
                </button>
                <p className="text-white text-sm">Phòng {showtime.theatreNumber}</p>
                {showtime.featureNames && showtime.featureNames.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {showtime.featureNames.map((feature, idx) => (
                      <span key={idx} className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          
          {getShowtimesForSelectedDate().length === 0 && (
            <div className="w-full text-center">
              <p className="text-white">Không có suất chiếu nào cho ngày đã chọn</p>
            </div>
          )}
        </div>
      )}

      {/* Hiển thị thông tin suất chiếu đã chọn */}
      {selectedShowtime && (
        <div className="w-auto mt-6 ml-32 mr-32 pt-5 pb-5 border-t-2 border-gray-400">
          <h3 className="text-xl text-red-400 font-bold mb-2">Suất chiếu đã chọn:</h3>
          <div className="flex space-x-4 flex-wrap">
            <p className="text-white">
              <span className="font-bold">Phim:</span> {selectedShowtime.movieTitle}
            </p>
            <p className="text-white">
              <span className="font-bold">Ngày:</span> {selectedShowtime.date}
            </p>
            <p className="text-white">
              <span className="font-bold">Giờ:</span> {selectedShowtime.time}
            </p>
            <p className="text-white">
              <span className="font-bold">Phòng:</span> {selectedShowtime.room}
            </p>
            {selectedShowtime.featureNames.length > 0 && (
              <p className="text-white">
                <span className="font-bold">Tính năng:</span> {selectedShowtime.featureNames.join(', ')}
              </p>
            )}
            <CountdownTimer onExpire={handleExpire} />
          </div>
        </div>
      )}

      {/* Seat selection component */}
      {boolRoom && selectedShowtime && (
        <SeatSelection 
          movie={{...movie, time: selectedTime}} 
          showtime={selectedShowtime}
        />
      )}
    </div>
  );
};

export default BuyTicketMovie;