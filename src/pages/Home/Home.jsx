import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

function Slider() {
  const images = [
    new URL('../../assets/images/BaMatLatKeo.jpg', import.meta.url).href,
    new URL('../../assets/images/Doraemon.png', import.meta.url).href,
    new URL('../../assets/images/UntilDawn.jpg', import.meta.url).href,
    new URL('../../assets/images/duoidayhoSlider.jpg', import.meta.url).href,
    new URL('../../assets/images/quythamabatSlider-01.jpg', import.meta.url).href,
    new URL('../../assets/images/28namhautantheSlider.jpg', import.meta.url).href,
    new URL('../../assets/images/elioSlider.jpg', import.meta.url).href,
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(intervalId);
  }, [nextSlide]);

  return (
    <div className="relative w-screen h-[650px] overflow-hidden bg-black group -mx-4 sm:-mx-6 lg:-mx-8">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`Slide ${index + 1}`}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
            currentSlide === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        />
      ))}

      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 
                  bg-white text-black w-10 h-10 rounded flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
      >
        <ChevronLeft className='w-full h-full' />
      </button>

      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 
                   bg-white text-black w-10 h-10 rounded flex items-center justify-center
                   opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
      >
        <ChevronRight className='w-full h-full'/>
      </button>

      <div className="absolute bottom-4 w-full flex justify-center items-center z-20">
        {images.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`mx-1 h-3 w-3 rounded-full cursor-pointer ${
              currentSlide === index ? 'bg-gray-800' : 'bg-gray-400'
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
}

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
      <div className="mb-12 flex space-x-4 justify-center">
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

function Home() {
  return (
    <div className="px-4 py-8">
      <div className="mb-12">
        <Slider />
      </div>

      <div className="mb-12 px-4 py-8">
        <Movies />
      </div>

      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Events &amp; Festivals</h2>
          <a className="text-red-500" href="#">
            Browse all
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <img
              alt="World Cinema"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/collections/ww-hg-promoswiper-v1.png?fit=crop&auto=compress%2cformat&w=444&h=300"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Witness big-screen stories from around the globe.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="Marvel's Thunderbolts"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/promos/thunderbolts-as-promoswiper-1.png?fit=crop&auto=compress%2cformat&w=592&h=400"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Be the first to witness Marvel's most dysfunctional team
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="20th Anniversary Celebration"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/promos/starwars-epsideiii-tos-promo-swiper-1.png?fit=crop&auto=compress%2cformat&w=600&h=400"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Returning to the big screen to celebrate the film's 20th Anniversary!
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="Discover Stories"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/promos/hiddengems-promoswiper.png?fit=crop&auto=compress%2cformat&w=600&h=400"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Discover stories that captivate and inspire.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Special Interest</h2>
          <a className="text-red-500" href="#">
            Browse all
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <img
              alt="Indian Cinema"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/collections/india-hg-promoswiper-v1.png?fit=crop&auto=compress%2cformat&w=592&h=400"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Indulge in the magic of Indian movies.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="Homegrown Cinema"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/collections/au-hg-promoswiper-v1.png?fit=crop&auto=compress%2cformat&w=696&h=468"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Experience the cinematic wonders of Australian talent.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="Chinese Cinema"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/collections/rs-china-hg-promoswiper-v3-1.png?fit=crop&auto=compress%2cformat&w=464&h=312"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Immerse yourself in the vibrant world of Chinese movies.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              alt="World Cinema"
              className="w-full h-full object-cover"
              src="https://imgix.hoyts.com.au/collections/ww-hg-promoswiper-v1.png?fit=crop&auto=compress%2cformat&w=444&h=300"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-white text-sm font-bold drop-shadow-lg">
                Witness big-screen stories from around the globe.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#1C1C1C] text-white min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {/* Screen Experiences Section */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Screen Experiences</h2>
              <a className="text-red-500" href="#">Browse all</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <img
                  alt="Lux cinema experience"
                  className="rounded-lg"
                  src="https://imgix.hoyts.com.au/experiences/hoyts-lux--experience-slide@3x.jpg?fit=crop&auto=compress%2cformat&w=368&h=249"
                />
                <div className="absolute bottom-4 left-4 text-white font-bold">
                  HOYTS LUX
                </div>
              </div>
              <div className="relative">
                <img
                  alt="Xtreme screen cinema experience"
                  className="rounded-lg"
                  src="https://imgix.hoyts.com.au/experiences/hoyts-xtremescreen--experience-slide@3x.jpg?fit=crop&auto=compress%2cformat&w=368&h=249"
                />
                <div className="absolute bottom-4 left-4 text-white font-bold">
                  HOYTS Xtreme Screen
                </div>
              </div>
              <div className="relative">
                <img
                  alt="D-Box cinema experience"
                  className="rounded-lg"
                  src="https://imgix.hoyts.com.au/experiences/hoyts-dbox--experience-slide@3x.jpg?fit=crop&auto=compress%2cformat&w=368&h=249"
                />
                <div className="absolute bottom-4 left-4 text-white font-bold">
                  HOYTS D-BOX
                </div>
              </div>
              <div className="relative">
                <img
                  alt="Onyx cinema experience"
                  className="rounded-lg"
                  src="https://imgix.hoyts.com.au/experiences/onyx.jpg?fit=crop&auto=compress%2cformat&w=368&h=249"
                />
                <div className="absolute bottom-4 left-4 text-white font-bold">
                  Onyx Cinema LED Technology
                </div>
              </div>
            </div>
          </section>
          {/* Offers & Rewards Section */}
          <section className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Offers &amp; Rewards</h2>
              <a className="text-red-500" href="#">Browse all</a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg">
                <img
                  alt="ANZ Circle at HOYTS"
                  className="rounded-lg mb-4"
                  src="https://imgix.hoyts.com.au/offers/thumbnails/anzcircle-partnership-card-1.jpg?fit=crop&auto=compress%2cformat&w=296&h=200"
                />
                <h3 className="font-bold">ANZ Circle at HOYTS</h3>
                <p className="text-gray-400">
                  Check out great offers and $12* general admission movie tickets every day at HOYTS.
                </p>
                <a className="text-red-500" href="#">Find out more</a>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <img
                  alt="Cheap Tuesday"
                  className="rounded-lg mb-4"
                  src="https://imgix.hoyts.com.au/offers/thumbnails/au-lux-cheap-tuesday-cards-1314-x-888.png?fit=crop&auto=compress%2cformat&w=296&h=200"
                />
                <h3 className="font-bold">Cheap Tuesday</h3>
                <p className="text-gray-400">
                  Enjoy $13* tickets and $25* HOYTS LUX tickets all Tuesday long! T&amp;Cs apply.
                </p>
                <a className="text-red-500" href="#">Find out more</a>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <img
                  alt="School Holidays"
                  className="rounded-lg mb-4"
                  src="https://imgix.hoyts.com.au/offers/thumbnails/au-holidayhangout-autumn25-cards.png?fit=crop&auto=compress%2cformat&w=296&h=200"
                />
                <h3 className="font-bold">School Holidays</h3>
                <p className="text-gray-400">
                  Dive into holiday fun with HOYTS family tickets*, and strap in for an adventure with exciting characters from Dog Man, A Minecraft Movie and Disney's Snow White.
                </p>
                <a className="text-red-500" href="#">Find out more</a>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <img
                  alt="Afterpay at HOYTS"
                  className="rounded-lg mb-4"
                  src="https://imgix.hoyts.com.au/offers/thumbnails/afterpay-card-2.jpg?fit=crop&auto=compress%2cformat&w=296&h=200"
                />
                <h3 className="font-bold">Afterpay at HOYTS</h3>
                <p className="text-gray-400">
                  Laugh. Cry. Pay it in 4. Afterpay is now accepted at HOYTS cinemas nationally.
                </p>
                <a className="text-red-500" href="#">Find out more</a>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg">
                <img
                  alt="Sunday Sessions"
                  className="rounded-lg mb-4"
                  src="https://imgix.hoyts.com.au/offers/thumbnails/10ticketoffer-cards.png?fit=crop&auto=compress%2cformat&w=296&h=200"
                />
                <h3 className="font-bold">$10 Movie Tickets</h3>
                <p className="text-gray-400">
                  Catch any movie before noon on Sundays from just $10*.
                </p>
                <a className="text-red-500" href="#">Find out more</a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Home;