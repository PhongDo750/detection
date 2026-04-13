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

            const response = await fetch(`${this.baseUrl}/api/v1/users/log-in`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                this.showMessage(
                    data.message || "Sai tài khoản hoặc mật khẩu",
                    "error"
                );
                return;
            }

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
