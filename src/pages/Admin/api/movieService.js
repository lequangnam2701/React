const API_BASE_URL = 'http://localhost:8001/api';

export class MovieService {
  // Helper method for making API requests
  static async makeRequest(url, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Handle empty responses (like DELETE requests)
      const contentType = response.headers.get('Content-Type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return response;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Helper method for multipart form requests
  static async makeMultipartRequest(url, options = {}) {
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        headers: {
          // Don't set Content-Type for FormData - browser will set it with boundary
          ...options.headers,
        },  
        ...options,
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      // Handle empty responses (like DELETE requests)
      const contentType = response.headers.get('Content-Type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
             
      return response;
    } catch (error) {
      console.error('Multipart API request failed:', error);
      throw error;
    }
  }

  // 1. Get all movies
  static async getAllMovies() {
    return this.makeRequest('/movies');
  }

  // 2. Get movies with pagination
  static async getMoviesPaginated(page = 0, size = 10, sortBy = 'title', sortDir = 'asc') {
    const params = new URLSearchParams({
      page: page.toString(),
      size: size.toString(),
      sortBy,
      sortDir,
    });
    
    return this.makeRequest(`/movies/paginated?${params}`);
  }

  // 3. Get movie by ID
  static async getMovieById(id) {
    return this.makeRequest(`/movies/${id}`);
  }

  // 4. Search movies by title
  static async searchMoviesByTitle(title) {
    const params = new URLSearchParams({ title });
    return this.makeRequest(`/movies/search?${params}`);
  }

  // 5. Get movies by status
  static async getMoviesByStatus(statusId) {
    return this.makeRequest(`/movies/status/${statusId}`);
  }

  // 6. Get movies by director
  static async getMoviesByDirector(directorId) {
    return this.makeRequest(`/movies/director/${directorId}`);
  }

  // 7. Get movies by genre
  static async getMoviesByGenre(genreId) {
    return this.makeRequest(`/movies/genre/${genreId}`);
  }

  static async createMovie(movieData, headerImageFile, posterImageFile) {
    const formData = new FormData();
    
    // Add the movie data as JSON string
    formData.append('movieData', JSON.stringify(movieData));
    
    // Add image files if provided
    if (headerImageFile) {
      formData.append('headerImage', headerImageFile);
    }
    if (posterImageFile) {
      formData.append('posterImage', posterImageFile);
    }
    
    return this.makeMultipartRequest('/movies', {
      method: 'POST',
      body: formData,
      // Don't set Content-Type header - let the browser set it with boundary
    });
  }

  static async updateMovie(id, movieData, headerImageFile, posterImageFile) {
    const formData = new FormData();
    
    // Add the movie data as JSON string
    formData.append('movieData', JSON.stringify(movieData));
    
    // Add image files if provided
    if (headerImageFile) {
      formData.append('headerImage', headerImageFile);
    }
    if (posterImageFile) {
      formData.append('posterImage', posterImageFile);
    }
    
    return this.makeMultipartRequest(`/movies/${id}`, {
      method: 'PUT',
      body: formData,
      // Don't set Content-Type header - let the browser set it with boundary
    });
  }

  // 12. Upload header image only
  static async uploadHeaderImage(movieId, imageFile) {
    const formData = new FormData();
    formData.append('file', imageFile);
    
    return this.makeMultipartRequest(`/movies/${movieId}/header-image`, formData);
  }

  // 13. Upload poster image only
  static async uploadPosterImage(movieId, imageFile) {
    const formData = new FormData();
    formData.append('file', imageFile);
    
    return this.makeMultipartRequest(`/movies/${movieId}/poster-image`, formData);
  }

  // 14. Delete movie
  static async deleteMovie(id) {
    return this.makeRequest(`/movies/${id}`, {
      method: 'DELETE',
    });
  }

  // Additional utility methods that might be useful

  // Get movies with advanced filtering
  static async getMoviesWithFilters(filters = {}) {
    const params = new URLSearchParams();
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        if (Array.isArray(filters[key])) {
          filters[key].forEach(value => params.append(key, value));
        } else {
          params.append(key, filters[key]);
        }
      }
    });
    
    return this.makeRequest(`/movies?${params}`);
  }

  // Bulk operations (if your API supports them)
  static async bulkDeleteMovies(movieIds) {
    return this.makeRequest('/movies/bulk-delete', {
      method: 'DELETE',
      body: JSON.stringify(movieIds),
    });
  }

  // Get movie statistics (if your API supports it)
  static async getMovieStats() {
    return this.makeRequest('/movies/stats');
  }

  // Validate movie data before sending
  static validateMovieData(movieData) {
    const errors = [];
    
    if (!movieData.title || movieData.title.trim().length === 0) {
      errors.push('Title is required');
    }
    
    if (movieData.runtimeMin && (movieData.runtimeMin < 1 || movieData.runtimeMin > 1000)) {
      errors.push('Runtime must be between 1 and 1000 minutes');
    }
    
    if (movieData.releaseDate && new Date(movieData.releaseDate) > new Date()) {
      errors.push('Release date cannot be in the future');
    }
    
    const validAgeRatings = ['G', 'PG', 'PG-13', 'R', 'NC-17'];
    if (movieData.ageRating && !validAgeRatings.includes(movieData.ageRating)) {
      errors.push('Invalid age rating');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Helper method to format movie data for API
  static formatMovieDataForAPI(formData) {
    return {
      title: formData.title?.trim() || '',
      description: formData.description?.trim() || '',
      releaseDate: formData.releaseDate || null,
      runtimeMin: formData.runtimeMin ? parseInt(formData.runtimeMin) : null,
      ageRating: formData.ageRating || 'G',
      trailerLink: formData.trailerLink?.trim() || '',
      synopsis: formData.synopsis?.trim() || '',
      bannerText: formData.bannerText?.trim() || '',
      directorId: formData.directorId ? parseInt(formData.directorId) : 1,
      statusId: formData.statusId ? parseInt(formData.statusId) : 1,
      genreIds: Array.isArray(formData.genreIds) ? formData.genreIds : [],
      castMemberIds: Array.isArray(formData.castMemberIds) ? formData.castMemberIds : []
    };
  }

  // Helper method to handle file uploads with progress
  static async uploadWithProgress(url, formData, onProgress = null) {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      
      if (onProgress) {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const percentComplete = (event.loaded / event.total) * 100;
            onProgress(percentComplete);
          }
        });
      }
      
      xhr.addEventListener('load', () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch (err) {
            resolve(xhr.responseText);
          }
        } else {
          reject(new Error(`HTTP error! status: ${xhr.status}`));
        }
      });
      
      xhr.addEventListener('error', () => {
        reject(new Error('Network error occurred'));
      });
      
      xhr.open('POST', `${API_BASE_URL}${url}`);
      xhr.send(formData);
    });
  }
}