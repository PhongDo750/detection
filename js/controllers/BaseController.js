/**
 * Base Controller - Chứa các method chung cho tất cả controllers
 */
class BaseController {
    constructor() {
        this.baseUrl = "http://localhost:8888";
        this.token = localStorage.getItem("accessToken");
    }

    /**
     * Kiểm tra user đã login chưa
     */
    checkAuth() {
        if (!this.token) {
            alert("Bạn chưa đăng nhập");
            window.location.href = "login.html";
            return false;
        }
        return true;
    }

    /**
     * Fetch API với Authorization header
     */
    async fetchWithAuth(url, options = {}) {
        try {
            const response = await fetch(url, {
                ...options,
                headers: {
                    Authorization: "Bearer " + this.token,
                    "Content-Type": "application/json",
                    ...(options.headers || {})
                }
            });

            // Nếu token hết hạn
            if (response.status === 401 || response.status === 403) {
                alert("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
                localStorage.removeItem("accessToken");
                window.location.href = "login.html";
                return null;
            }

            return response;

        } catch (error) {
            console.error("Fetch error:", error);
            throw new Error("Lỗi kết nối server");
        }
    }

    /**
     * GET request
     */
    async get(endpoint) {
        const response = await this.fetchWithAuth(this.baseUrl + endpoint);
        if (!response || !response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Request failed");
        }
        return response.json();
    }

    /**
     * POST request
     */
    async post(endpoint, data) {
        const response = await this.fetchWithAuth(this.baseUrl + endpoint, {
            method: "POST",
            body: JSON.stringify(data)
        });
        if (!response || !response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Request failed");
        }
        return response.json();
    }

    /**
     * PUT request
     */
    async put(endpoint, data) {
        const response = await this.fetchWithAuth(this.baseUrl + endpoint, {
            method: "PUT",
            body: JSON.stringify(data)
        });
        if (!response || !response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Request failed");
        }
        return response.json();
    }

    /**
     * DELETE request
     */
    async delete(endpoint) {
        const response = await this.fetchWithAuth(this.baseUrl + endpoint, {
            method: "DELETE"
        });
        if (!response || !response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Request failed");
        }
        return response.json();
    }

    /**
     * POST request với FormData (cho file upload)
     */
    async postFormData(endpoint, formData) {
        try {
            const response = await fetch(this.baseUrl + endpoint, {
                method: "POST",
                headers: {
                    Authorization: "Bearer " + this.token
                },
                body: formData
            });

            if (response.status === 401 || response.status === 403) {
                alert("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
                localStorage.removeItem("accessToken");
                window.location.href = "login.html";
                return null;
            }

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Request failed");
            }
            return response.json();

        } catch (error) {
            console.error("FormData request error:", error);
            throw error;
        }
    }
}
