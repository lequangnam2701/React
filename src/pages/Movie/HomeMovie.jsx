import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HomeMovie() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusMovie, setStatusMovie] = useState("Now Showing");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data concurrently
        const [moviesResponse, genresResponse, directorsResponse] = await Promise.all([
          fetch('http://localhost:8001/api/movies'),
          fetch('http://localhost:8001/api/genres'),
          fetch('http://localhost:8001/api/directors')
        ]);

        // Check if all responses are ok
        if (!moviesResponse.ok || !genresResponse.ok || !directorsResponse.ok) {
          throw new Error('Failed to fetch data from one or more endpoints');
        }

        // Parse all responses
        const [moviesData, genresData, directorsData] = await Promise.all([
          moviesResponse.json(),
          genresResponse.json(),
          directorsResponse.json()
        ]);

        setMovies(moviesData);
        setGenres(genresData);
        setDirectors(directorsData);
        
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getDisplayStatus = (statusId) => {
    switch (statusId) {
      case 1:
        return "Now Showing";
      case 2:
        return "Coming Soon";
      case 3:
        return "Hot Showing";
      default:
        return "Now Showing";
    }
  };

  const filterStatusMovie = movies.filter(movie => 
    getDisplayStatus(movie.statusId) === statusMovie
  );

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins} phút`;
  };

  // Fixed: Get genres from API data instead of hardcoded map
  const getGenresString = (genreIds) => {
    if (!genreIds || !Array.isArray(genreIds) || genres.length === 0) {
      return "N/A";
    }
    
    const genreNames = genreIds
      .map(id => {
        const genre = genres.find(g => g.id === id);
        return genre ? genre.genreName : null;
      })
      .filter(name => name !== null);
    
    return genreNames.length > 0 ? genreNames.join(", ") : "N/A";
  };

  // Optional: Function to get director name
  const getDirectorName = (directorId) => {
    if (!directorId || directors.length === 0) {
      return "N/A";
    }
    
    const director = directors.find(d => d.id === directorId);
    return director ? director.directorName : "N/A";
  };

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
                        ${statusMovie === "Hot Showing" ? "text-white border-b-red-700" : "text-gray-400"}`}
            onClick={() => setStatusMovie("Hot Showing")}
          >
            Hot Showing
          </button>

          <button 
            className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                        ${statusMovie === "Coming Soon" ? "text-white border-b-red-700" : "text-gray-400"}`}
            onClick={() => setStatusMovie("Coming Soon")}
          >
            Coming Soon
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
          {filterStatusMovie.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 text-xl">
              No movies available for {statusMovie}
            </div>
          ) : (
            filterStatusMovie.map((movie) => (
              <div key={movie.id} className="flex flex-col bg-[#1C1C1C] rounded-xl shadow-md overflow-hidden h-[700px]">
                <img 
                  src={movie.posterImage || '/placeholder-movie.jpg'} 
                  alt={movie.title} 
                  className="w-full h-[500px] object-cover" 
                  onError={(e) => {
                    e.target.src = '/placeholder-movie.jpg'; // Fallback image
                  }}
                />
                
                <div className="p-4">
                  {statusMovie !== "Coming Soon" ? (
                    <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                      <h2 className="text-lg font-semibold text-red-400 mb-1 hover:text-red-300">
                        {movie.title}
                      </h2>
                    </Link>
                  ) : (
                    <h2 className="text-lg font-semibold text-red-400 mb-1">
                      {movie.title}
                    </h2>
                  )}
                  <p className="text-sm text-white">
                    <strong>Genre:</strong> {getGenresString(movie.genreIds)}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Duration:</strong> {formatRuntime(movie.runtimeMin)}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Age Rating:</strong> {movie.ageRating}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Release Date:</strong> {new Date(movie.releaseDate).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-white">
                    <strong>Director:</strong> {getDirectorName(movie.directorId)}
                  </p>
                </div>
                
                {statusMovie !== "Coming Soon" ? (
                  <div className="flex justify-center mt-auto pb-5">
                    <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                      <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-400 transition duration-200">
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