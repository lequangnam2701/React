import "@fortawesome/fontawesome-free/css/all.min.css";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [, setDirectors] = useState([]);
  const [, setGenres] = useState([]);
  const [statusMovie, setStatusMovie] = useState("Now Showing");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getImageUrl = (movie) => {
    if (movie.posterImage && movie.posterImage.startsWith('http')) {
      return movie.posterImage;
    }
    if (movie.headerImage && movie.headerImage.startsWith('http')) {
      return movie.headerImage;
    }
    return "/default-movie-poster.jpg";
  };
 
  // Fetch all required data
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        
        // Fetch all data concurrently
        const [moviesResponse, directorsResponse, genresResponse] = await Promise.all([
          fetch('http://localhost:8001/api/movies'),
          fetch('http://localhost:8001/api/directors'),
          fetch('http://localhost:8001/api/genres')
        ]);

        if (!moviesResponse.ok || !directorsResponse.ok || !genresResponse.ok) {
          throw new Error('Failed to fetch data');
        }

        const [moviesData, directorsData, genresData] = await Promise.all([
          moviesResponse.json(),
          directorsResponse.json(),
          genresResponse.json()
        ]);

        // Store directors and genres in state
        setDirectors(directorsData);
        setGenres(genresData);

        // Transform movies data with proper director and genre information
        const transformedMovies = moviesData.map(movie => {
          // Find director name
          const director = directorsData.find(d => d.id === movie.directorId);
          const directorName = director ? director.directorName : "Unknown Director";

          // Find genre names
          const movieGenres = movie.genreIds?.map(genreId => {
            const genre = genresData.find(g => g.id === genreId);
            return genre ? genre.genreName : null;
          }).filter(Boolean) || [];

          return {
            id: movie.id,
            title: movie.title,
            Director: directorName,
            genre: movieGenres.length > 0 ? movieGenres.join(', ') : "Unknown Genre",
            content: movie.synopsis || movie.description || "",
            duration: movie.runtimeMin ? `${movie.runtimeMin} phút` : "Unknown",
            image: getImageUrl(movie),
            status: getMovieStatus(movie.statusId),
            ageRating: movie.ageRating || "Not Rated",
            releaseDate: movie.releaseDate,
            originalData: {
              posterImage: movie.posterImage,
              headerImage: movie.headerImage,
              genreIds: movie.genreIds,
              directorId: movie.directorId,
              castMemberIds: movie.castMemberIds
            }
          };
        });
        
        setMovies(transformedMovies);
        console.log('Movies loaded with proper data:', transformedMovies);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  const getMovieStatus = (statusId) => {
    switch (statusId) {
      case 1: return "Now Showing";
      case 2: return "Coming Soon";
      case 3: return "Hot Showing";
      default: return "Unknown";
    }
  };

  const MovieCard = ({ movie, index }) => {
    const [imageSrc, setImageSrc] = useState(movie.image);
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleImageError = () => {
      console.log(`Image failed to load: ${imageSrc}`);
      setImageSrc("/default-movie-poster.jpg");
    };

    const handleImageLoad = () => {
      setImageLoaded(true);
    };

    return (
      <div key={index} className="flex flex-col bg-[#1C1C1C] rounded-xl shadow-md overflow-hidden h-[700px]">
        <div className="relative w-full h-[500px]">
          {!imageLoaded && (
            <div className="absolute inset-0 bg-gray-600 animate-pulse flex items-center justify-center">
              <span className="text-white">Loading...</span>
            </div>
          )}
          <img 
            src={imageSrc} 
            alt={movie.title} 
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onError={handleImageError}
            onLoad={handleImageLoad}
          />
        </div>
        
        <div className="p-4 flex-grow">
          {statusMovie !== "Coming Soon"
            ? <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
                <h2 className="text-lg font-semibold text-red-400 mb-2 hover:text-red-300 transition-colors">
                  {movie.title}
                </h2>
              </Link>
            : <h2 className="text-lg font-semibold text-red-400 mb-2">{movie.title}</h2>
          }
          <p className="text-sm text-white mb-1"><strong>Director:</strong> {movie.Director}</p>
          <p className="text-sm text-white mb-1"><strong>Genre:</strong> {movie.genre}</p>
          <p className="text-sm text-white mb-1"><strong>Duration:</strong> {movie.duration}</p>
          <p className="text-sm text-white mb-1"><strong>Age Rating:</strong> {movie.ageRating}</p>
          <p className="text-sm text-white">
                    <strong>Release Date:</strong> {new Date(movie.releaseDate).toLocaleDateString()}
          </p>
        </div>
             
        {statusMovie !== "Coming Soon" ? (
          <div className="flex justify-center mt-auto pb-10">
            <Link to={`/buyTicketMovie/${movie.id}`} state={{ movie }}>
              <button className="bg-red-500 text-white px-10 py-2 rounded hover:bg-red-400 transition-colors">
                Buy Ticket
              </button>
            </Link>
          </div>
        ) : (
          <div className="flex justify-center mt-auto pb-5">
            <div className="text-gray-400 text-sm">Coming Soon</div>
          </div>
        )}
      </div>
    );
  };

  const filterStatusMovie = movies.filter(movie => movie.status === statusMovie);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-white text-xl">Loading movies...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-red-500 text-xl">Error loading movies: {error}</div>
      </div>
    );
  }

  return (
    <div className="m-auto">
      <div className="mb-12 flex space-x-4 justify-center hidden">
        <button className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                            ${statusMovie === "Now Showing" ? "text-white border-b-red-700" : "text-gray-400"}`}
          onClick={() => setStatusMovie("Now Showing")}
        >
          Now Showing
        </button>

        <button className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                            ${statusMovie === "Hot Showing" ? "text-white border-b-red-700" : "text-gray-400"}`}
          onClick={() => setStatusMovie("Hot Showing")}
        >
          Hot Showing
        </button>

        <button className={`border-b-4 border-transparent px-6 py-3 transition duration-200 hover:border-red-700 text-4xl font-semibold
                            ${statusMovie === "Coming Soon" ? "text-white border-b-red-700" : "text-gray-400"}`}
          onClick={() => setStatusMovie("Coming Soon")}
        >
          Coming Soon
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {filterStatusMovie.map((movie, index) => (
          <MovieCard key={movie.id} movie={movie} index={index} />
        ))}
      </div>
    </div>    
  );
}

const HoytsXtremeScreen = () => {
  const location = useLocation();
  const {
    image = "",
    alt = "Default Alt",
    title = "Default Title",
    features = [],
  } = location.state || {};

  return (
    <div className="bgbg-gray-800 from-black via-[#0a0a0a] to-black text-white font-sans min-h-screen">
      <div className="max-w-full mx-6 md:mx-10 lg:mx-16 xl:mx-24 2xl:mx-32 pt-8">
      
        <div className="relative w-full max-w-[1920px] h-[650px] mx-auto overflow-hidden rounded-md">
          <img src={image} alt={alt} className="w-full h-full object-cover" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 max-w-xl">
            <h1 className="text-white text-2xl md:text-3xl font-normal leading-tight">
              {title}
            </h1>
            <p className="text-gray-400 text-xs md:text-sm mt-1">
              {features.join(" | ")}
            </p>
            <button
              type="button"
              className="mt-2 flex items-center gap-2 text-red-600 text-sm font-semibold hover:underline"
            >
              <i className="fas fa-route text-red-600" />
              Get directions
            </button>
          </div>
        </div>

        <div className="mt-12">
          <Movies/>
        </div>

      </div>
    </div>
  );
};

export default HoytsXtremeScreen;
