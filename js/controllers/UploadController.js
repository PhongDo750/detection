import { DetectionControllerApi, DetectionRequest } from "../runtime-api/browser.js";
import { BaseController } from "./BaseController.js";

/**
 * Upload Controller - Quản lý upload và detection
 */
class UploadController extends BaseController {
    constructor() {
        super();
        this.messageElement = document.getElementById("message");
        this.infoElement = document.getElementById("info");
        this.uploadBtn = document.getElementById("uploadBtn");
        this.detectBtn = document.getElementById("detectBtn");
        this.videoFileInput = document.getElementById("videoFile");
        this.backHomeBtn = document.getElementById("backHomeBtn");
        this.detectionApi = new DetectionControllerApi(this.apiClient);

        this.init();
    }

    init() {
        // Check auth
        if (!this.checkAuth()) return;

        // Check model & version
        this.checkModelAndVersion();

        // Display model & version info
        this.displayModelInfo();

        // Setup event listeners
        this.setupListeners();
    }

    checkModelAndVersion() {
        const modelId = localStorage.getItem("selectedModelId");
        const versionId = localStorage.getItem("selectedVersionId");

        if (!modelId || !versionId) {
            alert("Bạn chưa chọn model và version");
            window.location.href = "home.html";
        }
    }

    displayModelInfo() {
        const modelName = localStorage.getItem("selectedModelName");
        const versionName = localStorage.getItem("selectedVersionName");

        const modelNameEl = document.getElementById("modelName");
        const versionNameEl = document.getElementById("versionName");

        if (modelNameEl) modelNameEl.innerText = modelName;
        if (versionNameEl) versionNameEl.innerText = versionName;
    }

    setupListeners() {
        this.uploadBtn.addEventListener("click", () => this.handleUpload());
        this.detectBtn.addEventListener("click", () => this.handleDetect());
        if (this.backHomeBtn) {
            this.backHomeBtn.addEventListener("click", () => {
                window.location.href = "home.html";
            });
        }
    }

    /**
     * Xử lý upload video
     */
    async handleUpload() {
        const file = this.videoFileInput.files[0];

        if (!file) {
            this.showMessage("Vui lòng chọn video", "error");
            return;
        }

        try {
            this.showMessage("Đang upload...", "loading");

            const formData = new FormData();
            formData.append("file", file);

            const response = await this.postFormData("/api/v1/video/save", formData);

            if (!response || !response.result) {
                this.showMessage("Upload thất bại", "error");
                return;
            }

            // Lưu video ID
            const videoId = response.result.id;
            localStorage.setItem("videoId", videoId);

            this.showMessage("Upload thành công!", "success");

            // Hiển thị nút detection
            this.detectBtn.style.display = "block";

        } catch (error) {
            console.error(error);
            this.showMessage("Lỗi kết nối server", "error");
        }
    }

    /**
     * Xử lý detection
     */
    async handleDetect() {
        const videoId = localStorage.getItem("videoId");
        const modelId = localStorage.getItem("selectedModelId");
        const versionId = localStorage.getItem("selectedVersionId");

        if (!videoId) {
            this.showMessage("Chưa có video để detect", "error");
            return;
        }

        try {
            this.showMessage("Đang gửi yêu cầu detection...", "loading");

            this.applyAuthHeader();
            const payload = DetectionRequest.constructFromObject({
                videoId: Number(videoId),
                modelId: Number(modelId),
                versionId: Number(versionId)
            });
            const response = await this.detectionApi.detectionVideo(payload);
            const detectionResult = this.unwrapResult(response);

            if (!Array.isArray(detectionResult)) {
                this.showMessage("Detection thất bại", "error");
                return;
            }

            // Lưu kết quả detection
            localStorage.setItem("detectionResult", JSON.stringify(detectionResult));

            this.showMessage("Detection thành công! Chuyển hướng tới kết quả...", "success");

            // Chuyển tới trang result
            setTimeout(() => {
                window.location.href = "result.html";
            }, 1500);

        } catch (error) {
            this.handleApiError(error, "Lỗi kết nối server");
            this.showMessage("Lỗi kết nối server", "error");
        }
    }

    /**
     * Hiển thị message
     */
    showMessage(message, type = "info") {
        if (!this.messageElement) return;

        const colors = {
            success: "green",
            error: "red",
            loading: "black",
            info: "black"
        };

        this.messageElement.style.color = colors[type] || "black";
        this.messageElement.innerText = message;
    }
}

// Khởi tạo controller khi DOM loaded
document.addEventListener("DOMContentLoaded", () => {
    new UploadController();
});
