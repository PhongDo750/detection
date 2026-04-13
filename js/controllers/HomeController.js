import { ModelControllerApi, VersionControllerApi } from "../runtime-api/browser.js";
import { BaseController } from "./BaseController.js";

/**
 * Home Controller - Quản lý trang chủ (chọn model & version)
 */
class HomeController extends BaseController {
    constructor() {
        super();

        // DOM Elements
        this.modal = document.getElementById("detectModal");
        this.videoBtn = document.getElementById("videoBtn");
        this.modelsBtn = document.getElementById("modelsBtn");
        this.closeBtn = document.getElementById("closeBtn");
        this.modelSelect = document.getElementById("modelSelect");
        this.versionSelect = document.getElementById("versionSelect");
        this.nextBtn = document.getElementById("nextBtn");
        this.messageElement = document.getElementById("message");

        // Data
        this.detectType = ""; // "video" hoặc "camera"
        this.allModels = [];
        this.selectedModel = null;
        this.selectedVersion = null;
        this.modelApi = new ModelControllerApi(this.apiClient);
        this.versionApi = new VersionControllerApi(this.apiClient);

        this.init();
    }

    init() {
        if (!this.checkAuth()) return;

        this.setupListeners();
    }

    setupListeners() {
        this.videoBtn.addEventListener("click", () => this.openDetectModal("video"));
        this.modelsBtn.addEventListener("click", () => this.goToModelsPage());

        if (this.closeBtn) {
            this.closeBtn.addEventListener("click", () => this.closeModal());
        }

        // Logout button
        const logoutBtn = document.getElementById("logoutBtn");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => this.handleLogout());
        }

        this.modelSelect.addEventListener("change", (e) => this.handleModelChange(e));
        this.nextBtn.addEventListener("click", () => this.handleNext());
    }

    /**
     * Mở modal chọn model
     */
    async openDetectModal(detectType) {
        this.detectType = detectType;
        this.modal.style.display = "flex";
        await this.loadModels();
    }

    /**
     * Load danh sách models từ API
     */
    async loadModels() {
        try {
            this.showMessage("Đang tải models...", "loading");

            this.applyAuthHeader();
            const response = await this.modelApi.findModelByName("", { page: 0, size: 100 });
            const pageData = this.unwrapResult(response);

            const modelsData = Array.isArray(pageData?.content) ? pageData.content : [];

            if (!modelsData || !modelsData.length) {
                this.showMessage("Không thể tải danh sách models", "error");
                return;
            }

            this.allModels = modelsData;

            this.renderModelSelect();
            this.showMessage("", "info");

        } catch (error) {
            this.handleApiError(error, "Lỗi tải models");
            this.showMessage("Lỗi tải models", "error");
        }
    }

    /**
     * Render models vào select
     */
    renderModelSelect() {
        this.modelSelect.innerHTML = `<option value="">-- Chọn Model --</option>`;
        this.versionSelect.innerHTML = `<option value="">-- Chọn Version --</option>`;

        this.allModels.forEach(model => {
            const option = document.createElement("option");
            option.value = model.id;
            option.textContent = model.name;
            option.dataset.model = JSON.stringify(model);
            this.modelSelect.appendChild(option);
        });
    }

    /**
     * Xử lý thay đổi model
     */
    async handleModelChange(e) {
        const modelId = e.target.value;
        this.versionSelect.innerHTML = `<option value="">-- Chọn Version --</option>`;

        if (!modelId) {
            return;
        }

        try {
            this.showMessage("Đang tải versions...", "loading");

            this.applyAuthHeader();
            const response = await this.versionApi.findVersionByModelId(Number(modelId));
            const versions = this.unwrapResult(response);
            if (!Array.isArray(versions)) {
                this.showMessage("Không thể tải versions", "error");
                return;
            }

            // Lưu model được chọn
            this.selectedModel = this.allModels.find(m => m.id == modelId);

            this.renderVersionSelect(versions);
            this.showMessage("", "info");

        } catch (error) {
            this.handleApiError(error, "Lỗi tải versions");
            this.showMessage("Lỗi tải versions", "error");
        }
    }

    /**
     * Render versions vào select
     */
    renderVersionSelect(versions) {
        this.versionSelect.innerHTML = `<option value="">-- Chọn Version --</option>`;

        versions.forEach(version => {
            const option = document.createElement("option");
            option.value = version.id;
            option.textContent = version.version || version.key;
            option.dataset.version = JSON.stringify(version);
            this.versionSelect.appendChild(option);
        });
    }

    /**
     * Xử lý nút Next
     */
    handleNext() {
        const selectedModelId = this.modelSelect.value;
        const selectedVersionId = this.versionSelect.value;

        if (!selectedModelId || !selectedVersionId) {
            this.showMessage("Vui lòng chọn model và version", "error");
            return;
        }

        // Lấy tên từ option
        const modelName = this.modelSelect.options[this.modelSelect.selectedIndex].text;
        const versionName = this.versionSelect.options[this.versionSelect.selectedIndex].text;

        // Lưu vào localStorage
        localStorage.setItem("selectedModelId", selectedModelId);
        localStorage.setItem("selectedVersionId", selectedVersionId);
        localStorage.setItem("selectedModelName", modelName);
        localStorage.setItem("selectedVersionName", versionName);

        this.closeModal();

        // Chuyển trang tương ứng với loại detection
        if (this.detectType === "video") {
            window.location.href = "upload.html";
        }
    }

    /**
     * Đi tới trang quản lý models
     */
    goToModelsPage() {
        window.location.href = "models.html";
    }

    /**
     * Đóng modal
     */
    closeModal() {
        this.modal.style.display = "none";
        this.showMessage("", "info");
    }

    /**
     * Xử lý đăng xuất
     */
    handleLogout() {
        if (confirm("Bạn có chắc chắn muốn đăng xuất?")) {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("selectedModelId");
            localStorage.removeItem("selectedVersionId");
            localStorage.removeItem("selectedModelName");
            localStorage.removeItem("selectedVersionName");
            localStorage.removeItem("videoId");
            localStorage.removeItem("detectionResult");
            window.location.href = "login.html";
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
    new HomeController();
});
