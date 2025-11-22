import config from "../config/config";

// Base API service using fetch
class ApiService {
  constructor() {
    this.baseURL = config.apiBaseUrl;
    console.log("🌐 API Service initialized with baseURL:", this.baseURL);
  }

  // Get token from localStorage
  getToken() {
    return localStorage.getItem("token");
  }

  // Get headers with token
  getHeaders(customHeaders = {}) {
    const headers = {
      "Content-Type": "application/json",
      ...customHeaders,
    };

    const token = this.getToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
      console.log("🔑 Token added to headers");
    } else {
      console.log("⚠️ No token found in localStorage");
    }

    return headers;
  }

  // Handle response
  async handleResponse(response) {
    console.log("📥 Response status:", response.status, response.statusText);
    const data = await response.json().catch(() => ({}));
    console.log("📥 Response data:", data);

    if (!response.ok) {
      console.error("❌ Response not OK:", {
        status: response.status,
        message: data.message,
        data: data,
      });

      // Handle 401 Unauthorized
      if (response.status === 401) {
        console.warn("🚨 401 Unauthorized - Redirecting to login");
        localStorage.removeItem("token");
        window.location.href = "/login";
      }

      throw {
        status: response.status,
        message: data.message || "Something went wrong",
        data: data,
      };
    }

    console.log("✅ Response successful");
    return data;
  }

  // GET request
  async get(endpoint, customHeaders = {}) {
    try {
      console.log("📤 GET Request:", `${this.baseURL}${endpoint}`);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "GET",
        headers: this.getHeaders(customHeaders),
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error("❌ GET Request failed:", error);
      throw error;
    }
  }

  // POST request
  async post(endpoint, data = {}, customHeaders = {}) {
    try {
      console.log("📤 POST Request:", `${this.baseURL}${endpoint}`);
      console.log("📤 POST Data:", data);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "POST",
        headers: this.getHeaders(customHeaders),
        body: JSON.stringify(data),
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error("❌ POST Request failed:", error);
      throw error;
    }
  }

  // PUT request
  async put(endpoint, data = {}, customHeaders = {}) {
    try {
      console.log("📤 PUT Request:", `${this.baseURL}${endpoint}`);
      console.log("📤 PUT Data:", data);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "PUT",
        headers: this.getHeaders(customHeaders),
        body: JSON.stringify(data),
      });
      return await this.handleResponse(response);
    } catch (error) {
      console.error("❌ PUT Request failed:", error);
      throw error;
    }
  }

  // PATCH request
  async patch(endpoint, data = {}, customHeaders = {}) {
    try {
      console.log("📤 PATCH Request:", `${this.baseURL}${endpoint}`);
      console.log("📤 PATCH Data:", data);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "PATCH",
        headers: this.getHeaders(customHeaders),
        body: JSON.stringify(data),
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error("❌ PATCH Request failed:", error);
      throw error;
    }
  }

  // DELETE request
  async delete(endpoint, customHeaders = {}) {
    try {
      console.log("📤 DELETE Request:", `${this.baseURL}${endpoint}`);
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "DELETE",
        headers: this.getHeaders(customHeaders),
      });

      return await this.handleResponse(response);
    } catch (error) {
      console.error("❌ DELETE Request failed:", error);
      throw error;
    }
  }
}

// Create and export a single instance
const apiService = new ApiService();
export default apiService;
