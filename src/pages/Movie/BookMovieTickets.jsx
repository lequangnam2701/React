import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function BookMovieTickets1() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusMovie, setStatusMovie] = useState("Now Showing");

  // Fetch movies from API
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:8001/api/movies');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setMovies(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching movies:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  // Helper function to map status ID to status name
  const getStatusName = (statusId) => {
    const statusMap = {
      1: "Now Showing",
      2: "Special Showing", 
      3: "Coming Soon"
    };
    return statusMap[statusId] || "Unknown";
  };

  // Helper function to format genre names from genre IDs
  const formatGenres = (genreIds) => {
    
    const genreMap = {
      1: "Action",
      2: "Adventure", 
      3: "Comedy",
      4: "Drama",
      5: "Sci-Fi",
      6: "Horror",
      7: "Romance",
      8: "Animation"
    };
    
    if (!genreIds || genreIds.length === 0) return "Unknown";
    
    return genreIds.map(id => genreMap[id] || "Unknown").join(", ");
  };

  // Filter movies based on selected status
  const filterStatusMovie = movies.filter(movie => {
    const movieStatus = getStatusName(movie.statusId);
    return movieStatus === statusMovie;
  });

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-white text-xl">Loading movies...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="text-red-500 text-xl">Error loading movies: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="m-auto">
        <div className="mb-12 flex space-x-4 justify-center">
          <button 
            className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                       ${statusMovie === "Now Showing" ? "text-white border-b-red-700" : "text-gray-400"}`}
            onClick={() => setStatusMovie("Now Showing")}
          >
            Now Showing
          </button>

          <button 
            className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                       ${statusMovie === "Special Showing" ? "text-white border-b-red-700" : "text-gray-400"}`}
            onClick={() => setStatusMovie("Special Showing")}
          >
            Special Showing
          </button>

          {/* <button 
            className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                       ${statusMovie === "Coming Soon" ? "text-white border-b-red-700" : "text-gray-400"}`}
            onClick={() => setStatusMovie("Coming Soon")}
          >
            Coming Soon
          </button> */}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {filterStatusMovie.length === 0 ? (
            <div className="col-span-full text-center text-white text-xl">
              No movies found for {statusMovie}
            </div>
          ) : (
            filterStatusMovie.map((movie) => (
              <div key={movie.id} className="flex flex-col bg-[#1C1C1C] rounded-xl shadow-md overflow-hidden h-[700px]">
                <img 
                 src={movie.posterImage || '/images/default-poster.jpg'}
                  alt={movie.title} 
                  className="w-full h-[500px] object-cover"
                  onError={(e) => {
                    e.target.src = '/images/default-poster.jpg';
                  }}
                />
                
                <div className="p-4">
                  {statusMovie !== "Coming Soon" ? (
                    <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                      <h2 className="text-lg font-semibold text-red-400 mb-1 hover:text-red-300 transition-colors">
                        {movie.title}
                      </h2>
                    </Link>
                  ) : (
                    <h2 className="text-lg font-semibold text-red-400 mb-1">
                      {movie.title}
                    </h2>
                  )}
                  
                  <p className="text-sm text-white">
                    <strong>Genre:</strong> {formatGenres(movie.genreIds)}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Duration:</strong> {movie.runtimeMin} minutes
                  </p>
                  <p className="text-sm text-white">
                    <strong>Age Rating:</strong> {movie.ageRating}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Release Date:</strong> {new Date(movie.releaseDate).toLocaleDateString()}
                  </p>
                </div>

                {statusMovie !== "Coming Soon" ? (
                  <div className="flex justify-center mt-auto pb-5">
                    <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                      <button className="bg-red-700 text-white px-4 py-2 rounded hover:bg-red-400 transition-colors">
                        Buy Ticket
                      </button>
                    </Link>
                  </div>
                ) : (
                  <div className="flex justify-center mt-auto pb-5">
                    <button className="bg-gray-600 text-white px-4 py-2 rounded cursor-not-allowed">
                      Coming Soon
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}