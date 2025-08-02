import axios from 'axios';

const API_BASE_URL = "http://localhost:8001/api/users";

export const changePassword = async (data) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/change-password`,
      data,
      {
        headers: {
          "Content-Type": "application/json",
          // If you need JWT auth here, add:
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
      }
    );
    return response.data; // e.g. { message: "Password changed successfully" }
  } catch (error) {
    console.error("Error in changePassword:", error);
    // If the server responded with JSON { message: "..." }
    if (error.response && error.response.data) {
      throw new Error(
        error.response.data.message ||
        "Có lỗi xảy ra khi đổi mật khẩu"
      );
    }
    throw new Error("Không thể kết nối đến máy chủ");
  }
};

export default { changePassword };
