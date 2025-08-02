import axios from 'axios';

const API_BASE_URL = "http://localhost:8001/api/auth";

export const registerUser = async (data) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/register`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error trong registerUser:", error);
    if (error.response && error.response.data) {
      throw new Error(error.response.data.message || "Có lỗi xảy ra trong quá trình đăng ký");
    }
    throw new Error("Có lỗi xảy ra trong quá trình đăng ký");
  }
};

export const loginUser = async (data) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, data, {
        headers: {
          "Content-Type": "application/json",
        },
        
      });
      return response.data;
    } catch (error) {
      console.error("Error trong loginUser:", error);
      if (error.response && error.response.data) {
        console.log(">> API trả về:", data);
        console.error("Chi tiết lỗi từ API:", error.response.data);
        const errorMessage =
          error.response.data.message ||
          error.response.data.token ||
          "Có lỗi xảy ra trong quá trình đăng nhập";
        throw new Error(errorMessage);
      }
      throw new Error("Có lỗi xảy ra trong quá trình đăng nhập");
    }
  };
  
  

export default { registerUser, loginUser };