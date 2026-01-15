import axiosInstance from "./axiosConfig";

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await axiosInstance.post("/user/register", userData);
    return response.data;
  } catch (error) {
    // If error.response is undefined (network/CORS error)
    throw error.response ? error.response.data : { message: error.message };
  }
};


// Login user
export const loginUser = async (credentials) => {
  try {
    const response = await axiosInstance.post("/user/login", credentials);
    return response.data; // Should include JWT and role
  } catch (error) {
    throw error.response.data;
  }
};
