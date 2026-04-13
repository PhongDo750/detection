import { FrameDetection, FrameDetectionDetail } from "../runtime-api/browser.js";
import { BaseController } from "./BaseController.js";

/**
 * Result Controller - Quản lý hiển thị kết quả detection
 */
class ResultController extends BaseController {
    constructor() {
        super();
        this.containerElement = document.getElementById("resultContainer");
        this.backHomeBtn = document.getElementById("backHomeBtn");
        this.frameDetections = []; // Lưu array FrameDetection objects

        this.init();
    }

    init() {
        this.setupListeners();
        this.loadAndDisplayResults();
    }

    setupListeners() {
        if (this.backHomeBtn) {
            this.backHomeBtn.addEventListener("click", () => {
                window.location.href = "home.html";
            });
        }
    }

    /**
     * Load kết quả từ localStorage và hiển thị
     */
    loadAndDisplayResults() {
        const resultData = localStorage.getItem("detectionResult");

        if (!resultData) {
            this.containerElement.innerHTML = "<p>Không có dữ liệu</p>";
            return;
        }

        try {
            const result = JSON.parse(resultData);
            const frames = Array.isArray(result)
                ? result
                : (result.frames || result);

            if (frames && frames.length > 0) {
                this.frameDetections = frames.map((item) => FrameDetection.constructFromObject(item));
                this.renderResults();
            } else {
                this.containerElement.innerHTML = "<p>Không phát hiện biển báo nào</p>";
            }

        } catch (error) {
            console.error("Error parsing result data:", error);
            this.containerElement.innerHTML = "<p>Lỗi dữ liệu</p>";
        }
    }

    /**
     * Render kết quả lên UI
     */
    renderResults() {
        this.containerElement.innerHTML = ""; // Clear container

        this.frameDetections.forEach((frameDetection) => {
            const card = this.createFrameCard(frameDetection);
            this.containerElement.appendChild(card);
        });
    }

    /**
     * Tạo card cho một frame
     */
    createFrameCard(frameDetection) {
        const card = document.createElement("div");
        card.className = "result-card";

        let detectionsHTML = this.generateDetectionsHTML(frameDetection.detections);

        card.innerHTML = `
            <img src="${frameDetection.urlImage}" alt="Frame image">
            <div class="info">
                <p><strong>Frame:</strong> ${frameDetection.frameIndex}</p>
                <p><strong>Time:</strong> ${frameDetection.timeSeconds?.toFixed ? frameDetection.timeSeconds.toFixed(2) : frameDetection.timeSeconds}s</p>
                ${detectionsHTML}
            </div>
        `;

        return card;
    }

    /**
     * Tạo HTML cho các detections trong frame
     */
    generateDetectionsHTML(details) {
        if (!details || details.length === 0) {
            return "<p>Không có phát hiện nào</p>";
        }

        let html = "";
        details.forEach((detail, index) => {
            const detailObj = detail instanceof FrameDetectionDetail 
                ? detail 
                : FrameDetectionDetail.constructFromObject(detail);

            const sign = detailObj.trafficSign || {};
            const nameVi = sign.nameVi || sign.name_vi || "";
            const nameEn = sign.nameEn || sign.name_en || "";
            const code = sign.code || "N/A";

            html += `
                <div class="detection-item">
                    <h3>Phát hiện ${index + 1}</h3>
                    <p><strong>Code:</strong> ${code}</p>
                    <p><strong>Tên (VI):</strong> ${nameVi || "N/A"}</p>
                    <p><strong>Tên (EN):</strong> ${nameEn || "N/A"}</p>
                    <p><strong>Confidence:</strong> ${((detailObj.confidence || 0) * 100).toFixed(2)}%</p>
                </div>
                <hr/>
            `;
        });

        return html;
    }

    /**
     * Export kết quả thành JSON
     */
    exportResults() {
        const dataStr = JSON.stringify(this.frameDetections, null, 2);
        const dataBlob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `detection_result_${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    }
}

// Khởi tạo controller khi DOM loaded
document.addEventListener("DOMContentLoaded", () => {
    new ResultController();
});
