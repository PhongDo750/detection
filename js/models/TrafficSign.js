/**
 * TrafficSign Class - Đại diện cho tbl_traffic_sign
 */
class TrafficSign {
    constructor(data = {}) {
        this.id = data.id || null;
        this.nameVi = data.nameVi || data.name_vi || "";
        this.nameEn = data.nameEn || data.name_en || "";
        this.code = data.code || "";
        this.description = data.description || "";
    }

    /**
     * Tạo TrafficSign từ response API
     */
    static fromAPI(apiData) {
        return new TrafficSign(apiData);
    }

    /**
     * Tạo mảng TrafficSigns từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => TrafficSign.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            nameVi: this.nameVi,
            nameEn: this.nameEn,
            code: this.code,
            description: this.description
        };
    }

    /**
     * Kiểm tra traffic sign có hợp lệ không
     */
    isValid() {
        return this.nameVi.trim().length > 0 && this.code.trim().length > 0;
    }

    /**
     * Lấy tên hiển thị (ưu tiên tiếng Việt)
     */
    getDisplayName() {
        return this.nameVi || this.nameEn || this.code;
    }
}
