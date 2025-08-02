// import axios from "axios";

// const API_URL = "http://localhost:8001/api";
// const DEFAULT_SHOWING_ID = "1"; // Added default showing ID of 1

// const apiClient = axios.create({
//   baseURL: API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) {
//       config.headers["Authorization"] = `Bearer ${token}`;
//       console.log("Using token:", token.substring(0, 10) + "...");
//     } else {
//       console.warn("No auth token found in localStorage");
//     }
//     return config;
//   },
//   (error) => {
//     console.error("Request interceptor error:", error);
//     return Promise.reject(error);
//   }
// );

// // Add response interceptor for better error handling
// apiClient.interceptors.response.use(
//   (response) => {
//     return response;
//   },
//   (error) => {
//     if (error.response) {
//       // The request was made and the server responded with a status code
//       // that falls out of the range of 2xx
//       console.error("Response error:", {
//         status: error.response.status,
//         headers: error.response.headers,
//         data: error.response.data,
//       });
      
//       // Handle specific error codes
//       switch (error.response.status) {
//         case 401:
//           console.error("Authentication error. Token might be invalid or expired.");
//           // You might want to redirect to login or refresh token here
//           break;
//         case 403:
//           console.error("Permission denied. User doesn't have access to this resource.");
//           break;
//       }
//     } else if (error.request) {
//       // The request was made but no response was received
//       console.error("No response received:", error.request);
//     } else {
//       // Something happened in setting up the request
//       console.error("Request setup error:", error.message);
//     }
//     return Promise.reject(error);
//   }
// );

// const seatService = {
//   getAllSeats: async (showingTimeId) => {
//     try {
//       // If showingTimeId is not provided, use the default ID
//       const idToUse = showingTimeId || DEFAULT_SHOWING_ID;
      
//       console.log(`Fetching seats for showing: ${idToUse}`);
      
//       // Handle numeric IDs and complex ID formats differently
//       // Try to extract just the numeric part if it's a complex ID
//       let processedId = idToUse;
      
//       // If it's in the format "21-19:45 AM", extract just the movie ID (21)
//       if (idToUse && idToUse.includes('-')) {
//         const parts = idToUse.split('-');
//         processedId = parts[0]; // Take the first part (movie ID)
//         console.log(`Converted complex ID "${idToUse}" to simple ID "${processedId}"`);
//       }
      
//       // Ensure proper encoding
//       const encodedShowingTimeId = encodeURIComponent(processedId);
      
//       // Check token before making request
//       const token = localStorage.getItem("token");
//       if (!token) {
//         console.warn("No authentication token available - this will likely cause a 403 error");
//       }
      
//       console.log(`Making API request to: /bookings/seats/all?showingTimeId=${encodedShowingTimeId}`);
      
//       const response = await apiClient.get(`/bookings/seats/all?showingTimeId=${encodedShowingTimeId}`);
//       console.log(`Successfully fetched ${response.data.length || 0} seats`);
//       return response.data;
//     } catch (error) {
//       console.error("Error fetching seats:", error);
      
//       // If we get a 403 error, retry with default showing ID=1
//       if (error.response?.status === 403) {
//         console.error("403 Forbidden: You don't have permission to view these seats.");
        
//         // If we're not already using the default ID and we haven't retried yet
//         if (showingTimeId !== DEFAULT_SHOWING_ID && !error._hasRetried) {
//           console.log(`Retrying request with default showingTimeId=${DEFAULT_SHOWING_ID}`);
          
//           // Mark that we've retried to prevent infinite loops
//           error._hasRetried = true;
          
//           // Try again with the default ID
//           return seatService.getAllSeats(DEFAULT_SHOWING_ID);
//         }
        
//         throw new Error("You don't have permission to view these seats. Please check your login status.");
//       } else if (error.response?.status === 404) {
//         // If we get a 404 error and we haven't tried the default ID yet
//         if (showingTimeId !== DEFAULT_SHOWING_ID && !error._hasRetried) {
//           console.log(`Showing ID ${showingTimeId} not found. Retrying with default ID=${DEFAULT_SHOWING_ID}`);
          
//           // Mark that we've retried to prevent infinite loops
//           error._hasRetried = true;
          
//           // Try again with the default ID
//           return seatService.getAllSeats(DEFAULT_SHOWING_ID);
//         }
        
//         throw new Error(`No showing found with ID: ${showingTimeId}`);
//       } else if (!error.response) {
//         throw new Error("Network error. Please check your connection.");
//       }
      
//       throw error;
//     }
//   },
  
//   // You could add more methods here for other seat-related operations
// };

// export default seatService;