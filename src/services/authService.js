import apiService from "./api";

// Authentication Service
class AuthService {
  // Register new user
  async register(userData) {
    try {
      console.log("📝 Register: Sending request with data:", {
        email: userData.email,
        name: userData.name,
      });
      const response = await apiService.post("/auth/register", userData);
      console.log("📝 Register: Response received:", response);

      // Handle backend response structure
      let token = null;
      let user = null;

      // Check if response has data object (backend structure)
      if (response.data) {
        token = response.data.token;
        // User data is directly in response.data (not nested in user object)
        user = {
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
        };
      } else {
        // Direct structure
        token = response.token;
        user = response.user;
      }

      // Save token to localStorage
      if (token) {
        localStorage.setItem("token", token);
        console.log("✅ Register: Token saved to localStorage");
      } else {
        console.warn("⚠️ Register: No token in response");
      }

      // Return in the format Redux expects
      return {
        token: token,
        user: user,
        success: response.success,
        message: response.message,
      };
    } catch (error) {
      console.error("❌ Register: Error occurred:", error);
      throw error;
    }
  }

  // Login user
  async login(credentials) {
    try {
      console.log("🔐 Login: Sending request with email:", credentials.email);
      const response = await apiService.post("/auth/login", credentials);
      console.log("🔐 Login: Response received:", response);
      console.log("🔍 Response.data:", response.data);
      console.log("🔍 Response.data.token:", response.data?.token);
      console.log("🔍 Response.data.user:", response.data?.user);

      // Handle backend response structure
      let token = null;
      let user = null;

      // Check if response has data object (backend structure)
      if (response.data) {
        token = response.data.token;
        // User data is directly in response.data (not nested in user object)
        user = {
          id: response.data.id,
          name: response.data.name,
          email: response.data.email,
        };
        console.log(
          "✅ Extracted from response.data - Token:",
          token ? "exists" : "missing",
        );
        console.log("✅ Extracted from response.data - User:", user);
      } else {
        // Direct structure
        token = response.token;
        user = response.user;
        console.log(
          "✅ Extracted directly - Token:",
          token ? "exists" : "missing",
        );
        console.log("✅ Extracted directly - User:", user);
      }

      // Save token to localStorage
      if (token) {
        localStorage.setItem("token", token);
        console.log("✅ Login: Token saved to localStorage");
      } else {
        console.warn("⚠️ Login: No token in response");
      }

      // Return in the format Redux expects
      const returnData = {
        token: token,
        user: user,
        success: response.success,
        message: response.message,
      };
      console.log("📦 Returning to Redux:", returnData);
      return returnData;
    } catch (error) {
      console.error("❌ Login: Error occurred:", error);
      throw error;
    }
  }

  // Logout user
  logout() {
    console.log("👋 Logout: Removing token from localStorage");
    localStorage.removeItem("token");
    return Promise.resolve();
  }

  // Get current user
  async getCurrentUser() {
    try {
      console.log("👤 GetCurrentUser: Fetching user data");
      const response = await apiService.get("/auth/me");
      console.log("👤 GetCurrentUser: Response received:", response);

      // Handle backend response structure
      if (response.data && response.data.user) {
        return {
          user: response.data.user,
          success: response.success,
          message: response.message,
        };
      } else if (response.user) {
        return {
          user: response.user,
          success: response.success,
          message: response.message,
        };
      }

      return response;
    } catch (error) {
      console.error("❌ GetCurrentUser: Error occurred:", error);
      throw error;
    }
  }

  // Check if user is authenticated
  isAuthenticated() {
    const token = localStorage.getItem("token");
    return !!token;
  }

  // Get token
  getToken() {
    return localStorage.getItem("token");
  }

  // Set token
  setToken(token) {
    localStorage.setItem("token", token);
  }

  // Remove token
  removeToken() {
    localStorage.removeItem("token");
  }
}

// Create and export a single instance
const authService = new AuthService();
export default authService;
