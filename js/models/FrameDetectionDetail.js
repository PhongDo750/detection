/**
 * FrameDetectionDetail Class - Đại diện cho tbl_frame_detection_detail
 */
class FrameDetectionDetail {
    constructor(data = {}) {
        this.id = data.id || null;
        this.trafficSign = data.trafficSign || data.traffic_sign || data.trafficSignResponse || null;
        this.confidence = data.confidence || 0;
        this.x = data.x ?? data.bboxX ?? 0;
        this.y = data.y ?? data.bboxY ?? 0;
        this.width = data.width ?? data.bboxW ?? 0;
        this.height = data.height ?? data.bboxH ?? 0;
        this.bboxX = this.x;
        this.bboxY = this.y;
        this.bboxW = this.width;
        this.bboxH = this.height;
        this.label = data.label || (this.trafficSign ? (this.trafficSign.nameVi || this.trafficSign.nameEn || this.trafficSign.name || "") : "");
        this.origImageWidth = data.origImageWidth || data.orig_image_width || 0;
        this.origImageHeight = data.origImageHeight || data.orig_image_height || 0;
        this.detectedAt = data.detectedAt || data.detected_at || null;
        this.frameDetectionId = data.frameDetectionId || data.tbl_frame_detectionid || null;
        this.trafficSignId = data.trafficSignId || data.tbl_traffic_signid || null;
    }

    /**
     * Tạo FrameDetectionDetail từ response API
     */
    static fromAPI(apiData) {
        return new FrameDetectionDetail(apiData);
    }

    /**
     * Tạo mảng FrameDetectionDetails từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => FrameDetectionDetail.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            label: this.label,
            confidence: this.confidence,
            bboxX: this.bboxX,
            bboxY: this.bboxY,
            bboxW: this.bboxW,
            bboxH: this.bboxH,
            origImageWidth: this.origImageWidth,
            origImageHeight: this.origImageHeight,
            frameDetectionId: this.frameDetectionId,
            trafficSignId: this.trafficSignId
        };
    }

    /**
     * Kiểm tra detail có hợp lệ không
     */
    isValid() {
        return this.label.trim().length > 0 && 
               this.confidence >= 0 && 
               this.frameDetectionId !== null;
    }

    /**
     * Tính toán diện tích bbox
     */
    getArea() {
        return this.bboxW * this.bboxH;
    }

    /**
     * Kiểm tra confidence cao không
     */
    isHighConfidence(threshold = 0.8) {
        return this.confidence >= threshold;
    }
}
