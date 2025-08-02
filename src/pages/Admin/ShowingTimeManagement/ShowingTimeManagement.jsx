import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Film, MapPin, Plus, Edit, Trash2, Search, AlertCircle, CheckCircle, X, Building } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8001/api/showing-times';
const MOVIES_API_URL = 'http://localhost:8001/api/movies';
const THEATRES_API_URL = 'http://localhost:8001/api/theatres';
const CINEMAS_API_URL = 'http://localhost:8001/api/cinemas';
const FEATURES_API_URL = 'http://localhost:8001/api/features';

const ShowingTimeManagement = () => {
  const [showingTimes, setShowingTimes] = useState([]);
  const [filteredShowings, setFilteredShowings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [activeTab, setActiveTab] = useState('list');
  const [movieFilter, setMovieFilter] = useState('');
  const [cinemaFilter, setCinemaFilter] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Reference data from APIs
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [cinemas, setCinemas] = useState([]);
  const [features, setFeatures] = useState([]);
  const [referencesLoaded, setReferencesLoaded] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    dateTime: '',
    movieId: '',
    theatreId: '',
    featureIds: [],
    cinemaId: ''
  });

  useEffect(() => {
    loadReferenceData();
  }, []);

  useEffect(() => {
    if (referencesLoaded) {
      fetchAllShowingTimes();
    }
  }, [referencesLoaded]);

  useEffect(() => {
    filterShowings();
  }, [showingTimes, movieFilter, cinemaFilter]);

  // Filter theaters based on selected cinema
  useEffect(() => {
    if (formData.cinemaId) {
      // Reset theatre selection when cinema changes
      setFormData(prev => ({ ...prev, theatreId: '' }));
    }
  }, [formData.cinemaId]);

  const loadReferenceData = async () => {
    try {
      const [moviesRes, theatresRes, cinemasRes, featuresRes] = await Promise.all([
        fetch(MOVIES_API_URL),
        fetch(THEATRES_API_URL),
        fetch(CINEMAS_API_URL),
        fetch(FEATURES_API_URL)
      ]);

      if (moviesRes.ok && theatresRes.ok && cinemasRes.ok && featuresRes.ok) {
        const [moviesData, theatresData, cinemasData, featuresData] = await Promise.all([
          moviesRes.json(),
          theatresRes.json(),
          cinemasRes.json(),
          featuresRes.json()
        ]);

        setMovies(moviesData);
        setTheatres(theatresData);
        setCinemas(cinemasData);
        setFeatures(featuresData);
        setReferencesLoaded(true);
      } else {
        // Fallback to sample data if APIs are not available
        setMovies([
          { id: 1, title: 'Avatar 3' },
          { id: 2, title: 'Dune 3' },
          { id: 3, title: 'Spider-Man: New Universe' },
          { id: 4, title: 'The Batman Returns' }
        ]);
        setTheatres([
          { id: 1, number: 'Theater A', cinemaId: 1 },
          { id: 2, number: 'Theater B', cinemaId: 1 },
          { id: 3, number: 'Theater C', cinemaId: 2 },
          { id: 4, number: 'Theater D', cinemaId: 2 }
        ]);
        setCinemas([
          { id: 1, name: 'Cinema Central', location: 'Downtown' },
          { id: 2, name: 'Cinema Plaza', location: 'Mall District' },
          { id: 3, name: 'Cinema Royal', location: 'Uptown' }
        ]);
        setFeatures([
          { id: 1, name: 'IMAX' },
          { id: 2, name: '3D' },
          { id: 3, name: 'Dolby Atmos' },
          { id: 4, name: 'Premium Sound' },
          { id: 5, name: '4DX' }
        ]);
        setReferencesLoaded(true);
        showMessage('Using sample data - reference APIs not available', 'error');
      }
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      // Fallback to sample data
      setMovies([
        { id: 1, title: 'Avatar 3' },
        { id: 2, title: 'Dune 3' },
        { id: 3, title: 'Spider-Man: New Universe' },
        { id: 4, title: 'The Batman Returns' }
      ]);
      setTheatres([
        { id: 1, number: 'Theater A', cinemaId: 1 },
        { id: 2, number: 'Theater B', cinemaId: 1 },
        { id: 3, number: 'Theater C', cinemaId: 2 },
        { id: 4, number: 'Theater D', cinemaId: 2 }
      ]);
      setCinemas([
        { id: 1, name: 'Cinema Central', location: 'Downtown' },
        { id: 2, name: 'Cinema Plaza', location: 'Mall District' },
        { id: 3, name: 'Cinema Royal', location: 'Uptown' }
      ]);
      setFeatures([
        { id: 1, name: 'IMAX' },
        { id: 2, name: '3D' },
        { id: 3, name: 'Dolby Atmos' },
        { id: 4, name: 'Premium Sound' },
        { id: 5, name: '4DX' }
      ]);
      setReferencesLoaded(true);
      showMessage('Using sample data - could not load reference data', 'error');
    }
  };

  const showMessage = (message, type = 'success') => {
    if (type === 'success') {
      setSuccess(message);
      setTimeout(() => setSuccess(''), 3000);
    } else {
      setError(message);
      setTimeout(() => setError(''), 3000);
    }
  };

  const fetchAllShowingTimes = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch showing times');
      const data = await response.json();
      setShowingTimes(data);
    } catch (err) {
      showMessage('Error fetching showing times: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchShowingTimesByMovie = async (movieId) => {
    if (!movieId) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/movie/${movieId}`);
      if (!response.ok) throw new Error('Failed to fetch showing times for movie');
      const data = await response.json();
      setShowingTimes(data);
      showMessage(`Found ${data.length} showing times for selected movie`);
    } catch (err) {
      showMessage('Error fetching showing times by movie: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchShowingTimesByCinema = async (cinemaId) => {
    if (!cinemaId) return;
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/cinema/${cinemaId}`);
      if (!response.ok) throw new Error('Failed to fetch showing times for cinema');
      const data = await response.json();
      setShowingTimes(data);
      showMessage(`Found ${data.length} showing times for selected cinema`);
    } catch (err) {
      showMessage('Error fetching showing times by cinema: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const createShowingTime = async (data) => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to create showing time');
      await response.json();
      showMessage('Showing time created successfully!');
      fetchAllShowingTimes();
      resetForm();
      setActiveTab('list');
    } catch (err) {
      showMessage('Error creating showing time: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const updateShowingTime = async (id, data) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error('Failed to update showing time');
      await response.json();
      showMessage('Showing time updated successfully!');
      fetchAllShowingTimes();
      setEditingId(null);
      resetForm();
    } catch (err) {
      showMessage('Error updating showing time: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const deleteShowingTime = async (id) => {
    if (!window.confirm('Are you sure you want to delete this showing time?')) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete showing time');
      showMessage('Showing time deleted successfully!');
      fetchAllShowingTimes();
    } catch (err) {
      showMessage('Error deleting showing time: ' + err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      dateTime: '',
      movieId: '',
      theatreId: '',
      featureIds: [],
      cinemaId: ''
    });
  };

  const filterShowings = () => {
    let filtered = showingTimes;
    
    if (movieFilter) {
      filtered = filtered.filter(showing => 
        showing.movieTitle.toLowerCase().includes(movieFilter.toLowerCase())
      );
    }
    
    if (cinemaFilter) {
      filtered = filtered.filter(showing => 
        showing.cinemaName && showing.cinemaName.toLowerCase().includes(cinemaFilter.toLowerCase())
      );
    }
    
    setFilteredShowings(filtered);
  };

  const handleSubmit = () => {
    const data = {
      ...formData,
      movieId: parseInt(formData.movieId),
      theatreId: parseInt(formData.theatreId),
      featureIds: formData.featureIds.map(id => parseInt(id))
    };

    if (editingId) {
      updateShowingTime(editingId, data);
    } else {
      createShowingTime(data);
    }
  };

  const startEdit = (showing) => {
    // Get feature IDs from feature names
    const featureIds = showing.featureNames.map(featureName => {
      const feature = features.find(f => f.name === featureName);
      return feature ? feature.id.toString() : null;
    }).filter(id => id !== null);

    // Get cinema ID from theatre
    const theatre = theatres.find(t => t.id === showing.theatreId);
    const cinemaId = theatre ? theatre.cinemaId : '';

    setFormData({
      dateTime: showing.dateTime,
      movieId: showing.movieId.toString(),
      theatreId: showing.theatreId.toString(),
      featureIds: featureIds,
      cinemaId: cinemaId.toString()
    });
    setEditingId(showing.id);
    setActiveTab('form');
  };

  const handleFeatureChange = (featureId) => {
    const currentFeatures = formData.featureIds;
    if (currentFeatures.includes(featureId)) {
      setFormData({
        ...formData,
        featureIds: currentFeatures.filter(id => id !== featureId)
      });
    } else {
      setFormData({
        ...formData,
        featureIds: [...currentFeatures, featureId]
      });
    }
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get available theaters for selected cinema
  const getAvailableTheatres = () => {
    if (!formData.cinemaId) return [];
    return theatres.filter(theatre => theatre.cinemaId === parseInt(formData.cinemaId));
  };

  // Get cinema name for a showing
  const getCinemaName = (showing) => {
    const theatre = theatres.find(t => t.id === showing.theatreId);
    if (theatre) {
      const cinema = cinemas.find(c => c.id === theatre.cinemaId);
      return cinema ? cinema.name : 'Unknown Cinema';
    }
    return showing.cinemaName || 'Unknown Cinema';
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-8"> 
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2 flex items-center justify-center gap-3">
            <Film className="w-10 h-10 text-purple-600" />
            Cinema Theater Management
          </h1>
          <p className="text-gray-600">Manage movie showing times across multiple cinemas</p>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-2 text-green-800">
            <CheckCircle className="w-5 h-5" />
            {success}
            <button onClick={() => setSuccess('')} className="ml-auto text-green-600 hover:text-green-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2 text-red-800">
            <AlertCircle className="w-5 h-5" />
            {error}
            <button onClick={() => setError('')} className="ml-auto text-red-600 hover:text-red-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('list')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'list'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            View Showings
          </button>
          <button
            onClick={() => {
              setActiveTab('form');
              setEditingId(null);
              resetForm();
            }}
            className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              activeTab === 'form'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Plus className="w-4 h-4" />
            Add Showing
          </button>
        </div>

        {/* Content */}
        {activeTab === 'list' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Search by Movie Title
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={movieFilter}
                      onChange={(e) => setMovieFilter(e.target.value)}
                      placeholder="Enter movie title..."
                      className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Search by Cinema
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      value={cinemaFilter}
                      onChange={(e) => setCinemaFilter(e.target.value)}
                      placeholder="Enter cinema name..."
                      className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Filter by Movie
                  </label>
                  <select
                    onChange={(e) => e.target.value ? fetchShowingTimesByMovie(e.target.value) : fetchAllShowingTimes()}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">All Movies</option>
                    {movies.map(movie => (
                      <option key={movie.id} value={movie.id}>
                        {movie.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Filter by Cinema
                  </label>
                  <select
                    onChange={(e) => e.target.value ? fetchShowingTimesByCinema(e.target.value) : fetchAllShowingTimes()}
                    className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="">All Cinemas</option>
                    {cinemas.map(cinema => (
                      <option key={cinema.id} value={cinema.id}>
                        {cinema.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4">
                <button
                  onClick={fetchAllShowingTimes}
                  disabled={loading}
                  className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
                >
                  {loading ? 'Loading...' : 'Refresh All'}
                </button>
              </div>
            </div>

            {/* Showing Times Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShowings.map(showing => (
                <div key={showing.id} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{showing.movieTitle}</h3>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(showing)}
                        className="p-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-600 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteShowingTime(showing.id)}
                        className="p-2 bg-red-50 hover:bg-red-100 rounded-lg text-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-3 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-purple-500" />
                      <span>{formatDateTime(showing.dateTime)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-purple-500" />
                      <span>{getCinemaName(showing)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-purple-500" />
                      <span>{showing.theatreNumber}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-purple-500" />
                      <div className="flex flex-wrap gap-1">
                        {showing.featureNames.map(feature => (
                          <span key={feature} className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredShowings.length === 0 && !loading && (
              <div className="text-center py-12">
                <Film className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No showing times found</p>
                <p className="text-gray-500">Try adjusting your filters or add a new showing time</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'form' && (
          <div className="bg-white rounded-xl p-8 max-w-2xl mx-auto border border-gray-200 shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {editingId ? 'Edit Showing Time' : 'Add New Showing Time'}
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={formData.dateTime}
                  onChange={(e) => setFormData({...formData, dateTime: e.target.value})}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Movie
                </label>
                <select
                  value={formData.movieId}
                  onChange={(e) => setFormData({...formData, movieId: e.target.value})}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a movie</option>
                  {movies.map(movie => (
                    <option key={movie.id} value={movie.id}>
                      {movie.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Cinema
                </label>
                <select
                  value={formData.cinemaId}
                  onChange={(e) => setFormData({...formData, cinemaId: e.target.value, theatreId: ''})}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a cinema</option>
                  {cinemas.map(cinema => (
                    <option key={cinema.id} value={cinema.id}>
                      {cinema.name} - {cinema.location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Theatre
                </label>
                <select
                  value={formData.theatreId}
                  onChange={(e) => setFormData({...formData, theatreId: e.target.value})}
                  className="w-full px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-400"
                  required
                  disabled={!formData.cinemaId}
                >
                  <option value="">
                    {formData.cinemaId ? 'Select a theatre' : 'Select a cinema first'}
                  </option>
                  {getAvailableTheatres().map(theatre => (
                    <option key={theatre.id} value={theatre.id}>
                      {theatre.number}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Features (Select multiple)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {features.map(feature => (
                    <label key={feature.id} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.featureIds.includes(feature.id.toString())}
                        onChange={() => handleFeatureChange(feature.id.toString())}
                        className="w-4 h-4 text-purple-600 bg-white border-gray-300 rounded focus:ring-purple-500"
                      />
                      <span className="text-gray-700">{feature.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white rounded-lg font-medium transition-colors"
                >
                  {loading ? 'Saving...' : (editingId ? 'Update Showing' : 'Create Showing')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setEditingId(null);
                    setActiveTab('list');
                  }}
                  className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowingTimeManagement;