export const API_BASE_URL = "http://localhost:8001/api";

export const api = {
  async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem("token");
    const headers = new Headers(options.headers || {});
    
    // If not doing form data, set json
    if (!(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
    }
    
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    
    const config: RequestInit = {
      ...options,
      headers,
    };
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    if (!response.ok) {
        throw new Error(await response.text());
    }
    return response.json();
  },
  
  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("employeeData");
  }
};
