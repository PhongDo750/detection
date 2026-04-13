import { ApiClient } from "../runtime-api/browser.js";

/**
 * Base Controller - Chứa các method chung cho tất cả controllers
 */
export class BaseController {
    constructor() {
        this.baseUrl = "http://localhost:8888";
        this.token = localStorage.getItem("accessToken");
        this.apiClient = ApiClient.instance;
        this.apiClient.basePath = this.baseUrl;
        this.applyAuthHeader();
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

    applyAuthHeader() {
        this.token = localStorage.getItem("accessToken");
        if (this.token) {
            this.apiClient.defaultHeaders.Authorization = `Bearer ${this.token}`;
        } else {
            delete this.apiClient.defaultHeaders.Authorization;
        }
    }

    unwrapResult(response) {
        if (response && typeof response === "object" && "result" in response) {
            return response.result;
        }
        return response;
    }

    handleApiError(error, fallbackMessage = "Lỗi kết nối server") {
        const status = error?.status || error?.response?.status;
        if (status === 401 || status === 403) {
            alert("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
            localStorage.removeItem("accessToken");
            window.location.href = "login.html";
            return;
        }
        console.error("API error:", error);
        throw new Error(fallbackMessage);
    }

    /**
     * POST request với FormData (cho file upload)
     */
    async postFormData(endpoint, formData) {
        try {
            this.applyAuthHeader();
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
                throw new Error("Request failed");
            }
            return response.json();

        } catch (error) {
            console.error("FormData request error:", error);
            throw error;
        }
    }
}
