import { UserControllerApi, UserRequest } from "../runtime-api/browser.js";
import { BaseController } from "./BaseController.js";

/**
 * Login Controller - Quản lý đăng nhập
 */
class LoginController extends BaseController {
    constructor() {
        super();
        this.loginForm = document.getElementById("loginForm");
        this.usernameInput = document.getElementById("username");
        this.passwordInput = document.getElementById("password");
        this.messageElement = document.getElementById("message");
        this.userApi = new UserControllerApi(this.apiClient);

        this.init();
    }

    init() {
        this.setupListeners();
    }

    setupListeners() {
        this.loginForm.addEventListener("submit", (e) => this.handleLogin(e));
    }

    /**
     * Xử lý đăng nhập
     */
    async handleLogin(e) {
        e.preventDefault();

        const username = this.usernameInput.value.trim();
        const password = this.passwordInput.value.trim();

        if (!username || !password) {
            this.showMessage("Vui lòng nhập đầy đủ thông tin", "error");
            return;
        }

        try {
            this.showMessage("Đang đăng nhập...", "loading");

            const payload = UserRequest.constructFromObject({ username, password });
            const data = await this.userApi.login(payload);

            // Lưu token
            if (!data.result || !data.result.accessToken) {
                this.showMessage("Lỗi: Không nhận được token", "error");
                return;
            }

            localStorage.setItem("accessToken", data.result.accessToken);
            this.showMessage("Đăng nhập thành công!", "success");

            // Chuyển trang sau 1 giây
            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);

        } catch (error) {
            console.error("Login error:", error);
            this.showMessage("Lỗi kết nối server", "error");
        }
    }

    /**
     * Hiển thị message
     */
    showMessage(message, type = "info") {
        const colors = {
            success: "green",
            error: "red",
            loading: "black",
            info: "black"
        };

        this.messageElement.style.color = colors[type] || "black";
        this.messageElement.innerText = message;
        this.messageElement.className = `message message--${type}`;
    }
}

// Khởi tạo controller khi DOM loaded
document.addEventListener("DOMContentLoaded", () => {
    new LoginController();
});
