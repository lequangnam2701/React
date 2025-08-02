import axios from 'axios';

const BASE_URL = 'http://localhost:8001/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(`API Error ${error.response.status}:`, error.response.data);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Request setup error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Helper function to extract valid showingTimeId
const extractShowingTimeId = (showingTimeId) => {
  console.log("Original showingTimeId received:", showingTimeId);

  if (!showingTimeId) {
    throw new Error("showingTimeId is required");
  }

  let idToUse = null;

  // Case 1: If it's already a simple numeric ID
  if (typeof showingTimeId === 'number' || (typeof showingTimeId === 'string' && /^\d+$/.test(showingTimeId))) {
    idToUse = showingTimeId;
  }
  // Case 2: If it's an object with an id property
  else if (typeof showingTimeId === 'object' && showingTimeId !== null) {
    if (showingTimeId.id && (typeof showingTimeId.id === 'number' || /^\d+$/.test(showingTimeId.id))) {
      idToUse = showingTimeId.id;
    } else if (showingTimeId.showingTimeId && (typeof showingTimeId.showingTimeId === 'number' || /^\d+$/.test(showingTimeId.showingTimeId))) {
      idToUse = showingTimeId.showingTimeId;
    }
  }

  if (!idToUse) {
    throw new Error("Invalid showingTimeId format. Expected a number or object with valid id/showingTimeId property");
  }

  console.log(`Using showing ID: ${idToUse}`);
  return idToUse;
};

export const bookingService = {
  getAllSeats: async (showingTimeId) => {
    try {
      const idToUse = extractShowingTimeId(showingTimeId);
      console.log(`Making request to get all seats for showing ID: ${idToUse}`);
      const response = await api.get(`/bookings/seats/all?showingTimeId=${idToUse}`);
      return response.data;
    } catch (error) {
      console.error("Error getting all seats:", error.message);
      throw error;
    }
  },

  getAvailableSeats: async (showingTimeId) => {
    try {
      const idToUse = extractShowingTimeId(showingTimeId);
      console.log(`Making request to get available seats for showing ID: ${idToUse}`);
      const response = await api.get(`/bookings/seats/available?showingTimeId=${idToUse}`);
      return response.data;
    } catch (error) {
      console.error("Error getting available seats:", error.message);
      throw error;
    }
  },

  // Create booking for logged-in user
  createUserBooking: async (showingTimeId, bookingData) => {
    try {
      const idToUse = extractShowingTimeId(showingTimeId);

      // Validate bookingData
      if (!bookingData || typeof bookingData !== 'object') {
        console.error("Invalid booking data:", bookingData);
        throw new Error("Invalid booking data");
      }

      if (!bookingData.ticketTypeQuantities || !bookingData.seatIds || !bookingData.snackQuantities) {
        console.error("Missing required booking data fields:", bookingData);
        throw new Error("Missing required booking data fields");
      }

      console.log(`Creating user booking for showing ID: ${idToUse}`);
      const response = await api.post(
        `/bookings/user?showingTimeId=${idToUse}`,
        JSON.stringify(bookingData),
        { headers: { 'Content-Type': 'application/json' } }
      );
      return response;
    } catch (error) {
      console.error("API Error Details:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        headers: error.response?.headers,
        config: error.config
      });
      throw error;
    }
  },

  // Create booking for guests (not logged in)
  createGuestBooking: async (guestName, guestEmail, showingTimeId, bookingData) => {
    try {
      const idToUse = extractShowingTimeId(showingTimeId);

      // Validate guest info
      if (!guestName || !guestEmail) {
        throw new Error("Guest name and email are required");
      }

      // Validate bookingData
      if (!bookingData || typeof bookingData !== 'object') {
        throw new Error("Invalid booking data");
      }

      console.log(`Creating guest booking for showing ID: ${idToUse}`);
      const response = await api.post(
        `/bookings/guest?guestName=${encodeURIComponent(guestName)}&guestEmail=${encodeURIComponent(guestEmail)}&showingTimeId=${idToUse}`,
        bookingData
      );
      return response;
    } catch (error) {
      console.error("Error creating guest booking:", error.message);
      throw error;
    }
  },

  // Get booking by ID
  getBookingById: (bookingId) => {
    if (!bookingId) {
      throw new Error("Booking ID is required");
    }
    return api.get(`/bookings/${bookingId}`);
  },

  // Get logged-in user's bookings
  getUserBookings: (userId) => {
    if (!userId) {
      throw new Error("User ID is required");
    }
    return api.get(`/bookings/user/${userId}`);
  },

  // Get guest bookings by email
  getGuestBookings: (guestEmail) => {
    if (!guestEmail) {
      throw new Error("Guest email is required");
    }
    return api.get(`/bookings/guest?guestEmail=${encodeURIComponent(guestEmail)}`);
  },

  // Process direct payment (non-VNPay)
  processDirectPayment: (bookingId, paymentData) => {
    if (!bookingId) {
      throw new Error("Booking ID is required");
    }
    return api.post(`/bookings/${bookingId}/payment`, paymentData);
  },

  // Create VNPay payment URL
  createVNPayUrl: (bookingId, paymentData) => {
    if (!bookingId) {
      throw new Error("Booking ID is required");
    }
    return api.post(`/bookings/${bookingId}/vnpay`, paymentData);
  },

  // Cancel booking
  cancelBooking: (bookingId) => {
    if (!bookingId) {
      throw new Error("Booking ID is required");
    }
    return api.delete(`/bookings/${bookingId}`);
  },

  // Get booking analytics (usually for admin)
  getBookingAnalytics: (startDate, endDate) => {
    if (!startDate || !endDate) {
      throw new Error("Start date and end date are required");
    }
    return api.get(`/bookings/analytics?startDate=${startDate}&endDate=${endDate}`);
  },

  // New method: Get all available showing times for a movie
  getShowingTimes: async (movieId) => {
    try {
      if (!movieId) {
        throw new Error("Movie ID is required");
      }
      const response = await api.get(`/movies/${movieId}/showings`);
      return response.data;
    } catch (error) {
      console.error("Error getting showing times:", error.message);
      throw error;
    }
  },

  // New method: Get showing details by ID
  getShowingDetails: async (showingTimeId) => {
    try {
      const idToUse = extractShowingTimeId(showingTimeId);
      const response = await api.get(`/showings/${idToUse}`);
      return response.data;
    } catch (error) {
      console.error("Error getting showing details:", error.message);
      throw error;
    }
  }
};

// Export the seatService for backward compatibility
export const seatService = {
  getAllSeats: async (showingTimeId) => {
    return bookingService.getAllSeats(showingTimeId);
  }
};

// Export the API instance as default export
export default api;