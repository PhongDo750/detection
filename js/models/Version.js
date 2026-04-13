/**
 * Version Class - Đại diện cho tbl_version
 */
class Version {
    constructor(data = {}) {
        this.id = data.id || null;
        this.version = data.version || data.name || ""; // version hoặc name
        this.key = data.key || "";
        this.createdAt = data.createdAt || null;
        this.modelId = data.modelId || data.tbl_modelId || null;
    }

    /**
     * Tạo Version từ response API
     */
    static fromAPI(apiData) {
        return new Version(apiData);
    }

    /**
     * Tạo mảng Versions từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => Version.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            version: this.version,
            key: this.key,
            modelId: this.modelId
        };
    }

    /**
     * Kiểm tra version có hợp lệ không
     */
    isValid() {
        return this.version.trim().length > 0 && this.key.trim().length > 0;
    }
}
