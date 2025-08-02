import Layout_Staff from '../components/layout'
import { Link } from "react-router-dom";
import { useState, useEffect } from 'react';

const Staff_home = () => { 
    const [movies, setMovies] = useState([]);
    const [directors, setDirectors] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch data from APIs
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                
                // Fetch all data concurrently
                const [moviesResponse, directorsResponse, genresResponse] = await Promise.all([
                    fetch('http://localhost:8001/api/movies'),
                    fetch('http://localhost:8001/api/directors'),
                    fetch('http://localhost:8001/api/genres')
                ]);

                // Check if all responses are ok
                if (!moviesResponse.ok || !directorsResponse.ok || !genresResponse.ok) {
                    throw new Error('Failed to fetch data');
                }

                const moviesData = await moviesResponse.json();
                const directorsData = await directorsResponse.json();
                const genresData = await genresResponse.json();

                setMovies(moviesData);
                setDirectors(directorsData);
                setGenres(genresData);
                
            } catch (err) {
                setError(err.message);
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Helper function to get director name by ID
    const getDirectorName = (directorId) => {
        const director = directors.find(d => d.id === directorId);
        return director ? director.directorName : 'Unknown Director';
    };

    // Helper function to get genre names by IDs
    const getGenreNames = (genreIds) => {
        if (!genreIds || genreIds.length === 0) return 'Unknown Genre';
        
        const genreNames = genreIds.map(id => {
            const genre = genres.find(g => g.id === id);
            return genre ? genre.genreName : null;
        }).filter(Boolean);
        
        return genreNames.join(', ');
    };

    // Filter movies with status "Now Showing" (statusId: 1)
    const filterStatusMovie = movies.filter(movie => movie.statusId === 1);

    // Loading state
    if (loading) {
        return (
            <Layout_Staff>
                <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <span className="ml-3 text-lg text-gray-600">Loading movies...</span>
                    </div>
                </div>
            </Layout_Staff>
        );
    }

    // Error state
    if (error) {
        return (
            <Layout_Staff>
                <div className="container mx-auto px-4 py-8">
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                        <strong>Error: </strong>
                        <span>{error}</span>
                    </div>
                </div>
            </Layout_Staff>
        );
    }

    // No movies found
    if (filterStatusMovie.length === 0) {
        return (
            <Layout_Staff>
                <div className="container mx-auto px-4 py-8">
                    <div className="text-center py-8">
                        <p className="text-gray-600 text-lg">No movies currently showing.</p>
                    </div>
                </div>
            </Layout_Staff>
        );
    }

    return (
        <Layout_Staff>
            <div className="container mx-auto px-4 py-8">
                <div className="m-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
                        {filterStatusMovie.map((movie) => (
                            <div key={movie.id} className="flex flex-col bg-white rounded-xl shadow-md overflow-hidden h-[700px]">
                                <img 
                                    src={movie.posterImage || movie.headerImage} 
                                    alt={movie.title} 
                                    className="w-full h-[500px] object-cover"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x600?text=No+Image';
                                    }}
                                />
                                
                                <div className="p-4 flex-grow">
                                    <h2 className="text-lg font-semibold text-slate-600 mb-2 line-clamp-2">
                                        {movie.title}
                                    </h2>
                                    <p className="text-sm text-slate-600 mb-1">
                                        <strong>Director:</strong> {getDirectorName(movie.directorId)}
                                    </p>
                                    <p className="text-sm text-slate-600 mb-1">
                                        <strong>Genre:</strong> {getGenreNames(movie.genreIds)}
                                    </p>
                                    <p className="text-sm text-slate-600 mb-1">
                                        <strong>Duration:</strong> {movie.runtimeMin} minutes
                                    </p>
                                    <p className="text-sm text-slate-600 mb-1">
                                        <strong>Age Rating:</strong> {movie.ageRating}
                                    </p>
                                    <p className="text-sm text-slate-600 mb-1">
                                        <strong>Release Date:</strong> {new Date(movie.releaseDate).toLocaleDateString()}
                                    </p>
                                </div>
                                
                                <div className="flex justify-center mt-auto pb-5 w-full">
                                    <Link to={`/bookingTicketMovie/${movie.id}`} state={{ movie }}>
                                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                                            Booking Ticket
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>   
        </Layout_Staff>
    );
};

export default Staff_home;