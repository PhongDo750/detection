/**
 * FrameDetection Class - Đại diện cho tbl_frame_detection
 */
class FrameDetection {
    constructor(data = {}) {
        this.id = data.id || null;
        this.frameIndex = data.frameIndex || 0;
        this.timeSeconds = data.timeSeconds || data.time_seconds || 0;
        this.urlImage = data.urlImage || data.url_image || "";
        this.createdAt = data.createdAt || null;
        this.detectionId = data.detectionId || data.tbl_detectionid || null;
        this.details = data.details || data.detections || []; // Mảng FrameDetectionDetail
    }

    /**
     * Tạo FrameDetection từ response API
     */
    static fromAPI(apiData) {
        return new FrameDetection(apiData);
    }

    /**
     * Tạo mảng FrameDetections từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => FrameDetection.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            frameIndex: this.frameIndex,
            urlImage: this.urlImage,
            detectionId: this.detectionId,
            details: this.details.map(d => d.toJSON ? d.toJSON() : d)
        };
    }

    /**
     * Kiểm tra frame detection có hợp lệ không
     */
    isValid() {
        return this.detectionId !== null && this.urlImage.trim().length > 0;
    }
}
