/**
 * Model Class - Đại diện cho tbl_model
 */
class Model {
    constructor(data = {}) {
        this.id = data.id || null;
        this.name = data.name || "";
        this.type = data.type || "";
        this.description = data.description || "";
        this.createdAt = data.createdAt || null;
        this.versions = data.versions || [];
    }

    /**
     * Tạo Model từ response API
     */
    static fromAPI(apiData) {
        return new Model(apiData);
    }

    /**
     * Tạo mảng Models từ response API
     */
    static fromAPIArray(apiDataArray) {
        return apiDataArray.map(item => Model.fromAPI(item));
    }

    /**
     * Chuyển đổi sang JSON để gửi lên server
     */
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            type: this.type,
            description: this.description,
            versions: this.versions
        };
    }

    /**
     * Kiểm tra model có hợp lệ không
     */
    isValid() {
        return this.name.trim().length > 0 && this.type.trim().length > 0;
    }
}
