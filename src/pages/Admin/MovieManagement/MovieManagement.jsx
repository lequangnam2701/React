import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Film, User, Calendar, Clock, Star } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8001/api';

const MovieApiApp = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('list');
  const [searchTitle, setSearchTitle] = useState('');
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    sortBy: 'title',
    sortDir: 'asc',
    totalPages: 0,
    totalElements: 0
  });
  const [formData, setFormData] = useState({
    title: '',
    ageRating: '',
    runtimeMin: '',
    releaseDate: '',
    trailerLink: '',
    description: '',
    bannerText: '',
    synopsis: '',
    directorId: '',
    statusId: '',
    genreIds: [],
    castMemberIds: []
  });
  const [editingMovie, setEditingMovie] = useState(null);
  const [headerImage, setHeaderImage] = useState(null);
  const [posterImage, setPosterImage] = useState(null);

  // API Functions
  const apiCall = async (url, options = {}) => {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        headers: {
          'Accept': 'application/json',
          ...options.headers
        },
        ...options
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const getAllMovies = async () => {
    setLoading(true);
    try {
      const data = await apiCall('/movies');
      setMovies(data);
    } catch (err) {
      console.error('Failed to fetch movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const getMoviesPaginated = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        size: pagination.size.toString(),
        sortBy: pagination.sortBy,
        sortDir: pagination.sortDir
      });
      
      const data = await apiCall(`/movies/paginated?${params}`);
      setMovies(data.content || []);
      setPagination(prev => ({
        ...prev,
        totalPages: data.totalPages || 0,
        totalElements: data.totalElements || 0
      }));
    } catch (err) {
      console.error('Failed to fetch paginated movies:', err);
    } finally {
      setLoading(false);
    }
  };

  // const getMovieById = async (id) => {
  //   setLoading(true);
  //   try {
  //     const data = await apiCall(`/movies/${id}`);
  //     return data;
  //   } catch (err) {
  //     console.error('Failed to fetch movie:', err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const searchMoviesByTitle = async () => {
    if (!searchTitle.trim()) return;
    
    setLoading(true);
    try {
      const data = await apiCall(`/movies/search?title=${encodeURIComponent(searchTitle)}`);
      setMovies(data);
    } catch (err) {
      console.error('Failed to search movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const createMovie = async () => {
    const formDataObj = new FormData();
    formDataObj.append('movieData', JSON.stringify({
      ...formData,
      runtimeMin: parseInt(formData.runtimeMin),
      directorId: parseInt(formData.directorId),
      statusId: parseInt(formData.statusId),
      genreIds: formData.genreIds.map(id => parseInt(id)),
      castMemberIds: formData.castMemberIds.map(id => parseInt(id))
    }));
    
    if (headerImage) formDataObj.append('headerImage', headerImage);
    if (posterImage) formDataObj.append('posterImage', posterImage);

    try {
      await fetch(`${API_BASE_URL}/movies`, {
        method: 'POST',
        body: formDataObj
      });
      
      setFormData({
        title: '', ageRating: '', runtimeMin: '', releaseDate: '',
        trailerLink: '', description: '', bannerText: '', synopsis: '',
        directorId: '', statusId: '', genreIds: [], castMemberIds: []
      });
      setHeaderImage(null);
      setPosterImage(null);
      setActiveTab('list');
      getAllMovies();
    } catch  {
      setError('Failed to create movie');
    }
  };

  const updateMovie = async (id) => {
    const formDataObj = new FormData();
    formDataObj.append('movieData', JSON.stringify({
      ...formData,
      runtimeMin: parseInt(formData.runtimeMin),
      directorId: parseInt(formData.directorId),
      statusId: parseInt(formData.statusId),
      genreIds: formData.genreIds.map(id => parseInt(id)),
      castMemberIds: formData.castMemberIds.map(id => parseInt(id))
    }));
    
    if (headerImage) formDataObj.append('headerImage', headerImage);
    if (posterImage) formDataObj.append('posterImage', posterImage);

    try {
      await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'PUT',
        body: formDataObj
      });
      
      setEditingMovie(null);
      setFormData({
        title: '', ageRating: '', runtimeMin: '', releaseDate: '',
        trailerLink: '', description: '', bannerText: '', synopsis: '',
        directorId: '', statusId: '', genreIds: [], castMemberIds: []
      });
      setHeaderImage(null);
      setPosterImage(null);
      setActiveTab('list');
      getAllMovies();
    } catch  {
      setError('Failed to update movie');
    }
  };

  const deleteMovie = async (id) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    
    try {
      await apiCall(`/movies/${id}`, { method: 'DELETE' });
      getAllMovies();
    } catch  {
      setError('Failed to delete movie');
    }
  };

  const handleEdit = async (movie) => {
    setFormData({
      title: movie.title || '',
      ageRating: movie.ageRating || '',
      runtimeMin: movie.runtimeMin?.toString() || '',
      releaseDate: movie.releaseDate || '',
      trailerLink: movie.trailerLink || '',
      description: movie.description || '',
      bannerText: movie.bannerText || '',
      synopsis: movie.synopsis || '',
      directorId: movie.directorId?.toString() || '',
      statusId: movie.statusId?.toString() || '',
      genreIds: movie.genreIds || [],
      castMemberIds: movie.castMemberIds || []
    });
    setEditingMovie(movie);
    setActiveTab('form');
  };

  const handleArrayInput = (value, field) => {
    const ids = value.split(',').map(id => id.trim()).filter(id => id);
    setFormData(prev => ({ ...prev, [field]: ids }));
  };

  useEffect(() => {
    getAllMovies();
  }, []);

  const MovieCard = ({ movie }) => (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{movie.title}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(movie)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-full"
          >
            <Edit2 size={16} />
          </button>
          <button
            onClick={() => deleteMovie(movie.id)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-full"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Star size={14} />
          <span>Rating: {movie.ageRating}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={14} />
          <span>Runtime: {movie.runtimeMin} min</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={14} />
          <span>Release: {movie.releaseDate}</span>
        </div>
        {movie.description && (
          <p className="text-gray-700 mt-3">{movie.description}</p>
        )}
      </div>
    </div>
  );

  return (
   <div className="min-h-screen bg-gradient-to-br p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
            <Film className="text-blue-400" />
            Movie Management System
          </h1>
          <p className="text-black">Manage your movie database with full CRUD operations</p>
        </div>
  
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-100 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}
  
        <div className="mb-6">
          <div className="flex gap-4 border-b border-gray-700">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-4 py-2 font-medium ${
                activeTab === 'list' 
                  ? 'border-b-2 border-blue-400 text-blue-400' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Movies List
            </button>
            <button
              onClick={() => {
                setActiveTab('form');
                setEditingMovie(null);
                setFormData({
                  title: '', ageRating: '', runtimeMin: '', releaseDate: '',
                  trailerLink: '', description: '', bannerText: '', synopsis: '',
                  directorId: '', statusId: '', genreIds: [], castMemberIds: []
                });
              }}
              className={`px-4 py-2 font-medium ${
                activeTab === 'form' 
                  ? 'border-b-2 border-blue-400 text-blue-400' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <Plus size={16} className="inline mr-2" />
              Add Movie
            </button>
          </div>
        </div>
  
        {activeTab === 'list' && (
          <div>
            <div className="bg-white/95 rounded-lg shadow-sm p-6 mb-6">
              <div className="flex flex-wrap gap-4 items-center justify-between">
                <div className="flex gap-4 items-center">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      placeholder="Search by title..."
                      value={searchTitle}
                      onChange={(e) => setSearchTitle(e.target.value)}
                      className="pl-10 pr-4 py-2 border border-gray-600 bg-white/95 text-white rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400 placeholder-gray-400"
                    />
                  </div>
                  <button
                    onClick={searchMoviesByTitle}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Search
                  </button>
                  <button
                    onClick={getAllMovies}
                    className="px-4 py-2 bg-white/95 text-black rounded-lg border border-black hover:bg-gray-500"
                  >
                    Show All
                  </button>
                </div>
                
                <div className="flex gap-2 items-center">
                  <select
                    value={pagination.size}
                    onChange={(e) => setPagination(prev => ({ ...prev, size: parseInt(e.target.value), page: 0 }))}
                    className="border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2"
                  >
                    <option value={5}>5 per page</option>
                    <option value={10}>10 per page</option>
                    <option value={20}>20 per page</option>
                  </select>
                  <button
                    onClick={getMoviesPaginated}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Load Paginated
                  </button>
                </div>
              </div>
              
              {pagination.totalElements > 0 && (
                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
                  <span className="text-sm text-gray-300">
                    Showing {pagination.page * pagination.size + 1} to{' '}
                    {Math.min((pagination.page + 1) * pagination.size, pagination.totalElements)} of{' '}
                    {pagination.totalElements} results
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setPagination(prev => ({ ...prev, page: Math.max(0, prev.page - 1) }))}
                      disabled={pagination.page === 0}
                      className="px-3 py-1 border border-gray-600 bg-gray-700 text-white rounded disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <span className="px-3 py-1 text-white">
                      Page {pagination.page + 1} of {pagination.totalPages}
                    </span>
                    <button
                      onClick={() => setPagination(prev => ({ ...prev, page: Math.min(prev.totalPages - 1, prev.page + 1) }))}
                      disabled={pagination.page >= pagination.totalPages - 1}
                      className="px-3 py-1 border border-gray-600 bg-gray-700 text-white rounded disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
  
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
                <p className="mt-2 text-gray-300">Loading movies...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            )}
          </div>
        )}
  
        {activeTab === 'form' && (
          <div className="bg-gray-100 rounded-lg shadow-sm p-6 text-black">
            <h2 className="text-2xl font-bold mb-6 text-black">
              {editingMovie ? 'Edit Movie' : 'Add New Movie'}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-black mb-2">Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Age Rating</label>
                <select
                  value={formData.ageRating}
                  onChange={(e) => setFormData(prev => ({ ...prev, ageRating: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select Rating</option>
                  <option value="G">G</option>
                  <option value="PG">PG</option>
                  <option value="PG-13">PG-13</option>
                  <option value="R">R</option>
                  <option value="NC-17">NC-17</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Runtime (minutes)</label>
                <input
                  type="number"
                  value={formData.runtimeMin}
                  onChange={(e) => setFormData(prev => ({ ...prev, runtimeMin: e.target.value }))}
                   className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Release Date</label>
                <input
                  type="date"
                  value={formData.releaseDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, releaseDate: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Director ID</label>
                <input
                  type="number"
                  value={formData.directorId}
                  onChange={(e) => setFormData(prev => ({ ...prev, directorId: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Status ID</label>
                <input
                  type="number"
                  value={formData.statusId}
                  onChange={(e) => setFormData(prev => ({ ...prev, statusId: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Trailer Link</label>
                <input
                  type="url"
                  value={formData.trailerLink}
                  onChange={(e) => setFormData(prev => ({ ...prev, trailerLink: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Genre IDs (comma-separated)</label>
                <input
                  type="text"
                  value={formData.genreIds.join(', ')}
                  onChange={(e) => handleArrayInput(e.target.value, 'genreIds')}
                  placeholder="1, 2, 3"
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Cast Member IDs (comma-separated)</label>
                <input
                  type="text"
                  value={formData.castMemberIds.join(', ')}
                  onChange={(e) => handleArrayInput(e.target.value, 'castMemberIds')}
                  placeholder="1, 2, 3"
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-black0 mb-2">Synopsis</label>
                <textarea
                  value={formData.synopsis}
                  onChange={(e) => setFormData(prev => ({ ...prev, synopsis: e.target.value }))}
                  rows={4}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Banner Text</label>
                <input
                  type="text"
                  value={formData.bannerText}
                  onChange={(e) => setFormData(prev => ({ ...prev, bannerText: e.target.value }))}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 placeholder-gray-400"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Header Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setHeaderImage(e.target.files[0])}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 file:mr-4 file:py-1 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-2">Poster Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPosterImage(e.target.files[0])}
                  className="w-full border border-gray-600 bg-white/95 text-black rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 file:mr-4 file:py-1 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                />
              </div>
            </div>
            
            <div className="flex gap-4 mt-6">
              <button
                onClick={() => editingMovie ? updateMovie(editingMovie.id) : createMovie()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {editingMovie ? 'Update Movie' : 'Create Movie'}
              </button>
              
              <button
                onClick={() => {
                  setActiveTab('list');
                  setEditingMovie(null);
                  setFormData({
                    title: '', ageRating: '', runtimeMin: '', releaseDate: '',
                    trailerLink: '', description: '', bannerText: '', synopsis: '',
                    directorId: '', statusId: '', genreIds: [], castMemberIds: []
                  });
                }}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};

export default MovieApiApp;