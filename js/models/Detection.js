/**
 * Detection Class - Đại diện cho tbl_detection
 */
class Detection {
    constructor(data = {}) {
        this.id = data.id || null;
        this.createdAt = data.createdAt || null;
        this.versionId = data.versionId || data.tbl_versionId || null;
        this.videoId = data.videoId || data.tbl_videoid || null;
    }

    /**
     * Tạo Detection từ response API
     */
    static fromAPI(apiData) {
        return new Detection(apiData);
    }

    /**
     * Tạo mảng Detections từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => Detection.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            createdAt: this.createdAt,
            versionId: this.versionId,
            videoId: this.videoId
        };
    }

    /**
     * Kiểm tra detection có hợp lệ không
     */
    isValid() {
        return this.versionId !== null && this.videoId !== null;
    }
}
