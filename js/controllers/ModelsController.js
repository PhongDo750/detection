import { Model, ModelControllerApi, Version, VersionControllerApi } from "../runtime-api/browser.js";
import { BaseController } from "./BaseController.js";

/**
 * Models Controller - Quản lý danh sách models và versions
 */
class ModelsController extends BaseController {
    constructor() {
        super();
        
        // DOM Elements
        this.searchInput = document.getElementById("searchInput");
        this.addModelBtn = document.getElementById("addModelBtn");
        this.modelsBody = document.getElementById("modelsBody");
        this.modelModal = document.getElementById("modelModal");
        this.modalTitle = document.getElementById("modalTitle");
        this.modelForm = document.getElementById("modelForm");
        this.cancelBtn = document.getElementById("cancelBtn");
        this.addVersionBtn = document.getElementById("addVersionBtn");
        this.versionSearchInput = document.getElementById("versionSearch");
        this.versionsContainer = document.getElementById("versionsContainer");
        this.versionsModal = document.getElementById("versionsModal");
        this.versionsViewTitle = document.getElementById("versionsViewTitle");
        this.versionsList = document.getElementById("versionsList");
        this.versionsEmptyState = document.getElementById("versionsEmptyState");
        this.closeVersionsBtn = document.getElementById("closeVersionsBtn");
        
        // Pagination
        this.paginationBar = document.getElementById("paginationBar");
        this.paginationInfo = document.getElementById("paginationInfo");
        this.pagePrev = document.getElementById("pagePrev");
        this.pageNext = document.getElementById("pageNext");
        
        // Data
        this.allModels = [];
        this.currentPage = 0;
        this.pageMeta = { totalPages: 0, totalElements: 0, number: 0 };
        this.PAGE_SIZE = 10;
        this.searchDebounceTimer = null;
        this.currentSearchTerm = "";
        this.formVersions = [];
        this.versionSearchTerm = "";
        this.modelApi = new ModelControllerApi(this.apiClient);
        this.versionApi = new VersionControllerApi(this.apiClient);

        this.init();
    }

    init() {
        if (!this.checkAuth()) return;

        this.setupListeners();
        this.loadModels();
    }

    setupListeners() {
        this.addModelBtn.addEventListener("click", () => this.openAddModelModal());
        this.cancelBtn.addEventListener("click", () => this.closeModal());
        this.modelForm.addEventListener("submit", (e) => this.handleFormSubmit(e));
        this.searchInput.addEventListener("input", (e) => this.handleSearch(e));
        this.pagePrev.addEventListener("click", () => this.previousPage());
        this.pageNext.addEventListener("click", () => this.nextPage());
        this.addVersionBtn.addEventListener("click", () => this.addVersionItem());
        this.versionSearchInput.addEventListener("input", (e) => this.handleVersionSearch(e));
        this.closeVersionsBtn.addEventListener("click", () => this.closeVersionsModal());
        this.versionsModal.addEventListener("click", (e) => {
            if (e.target === this.versionsModal) {
                this.closeVersionsModal();
            }
        });
        this.modelModal.addEventListener("click", (e) => {
            if (e.target === this.modelModal) {
                this.closeModal();
            }
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                this.closeModal();
                this.closeVersionsModal();
            }
        });
        
        // Back button
        if (document.getElementById("backBtn")) {
            document.getElementById("backBtn").addEventListener("click", () => {
                window.location.href = "home.html";
            });
        }
    }

    /**
     * Load danh sách models từ API
     */
    async loadModels(page = 0) {
        try {
            this.applyAuthHeader();
            const keyword = this.currentSearchTerm.length > 0 ? this.currentSearchTerm : "";
            const response = await this.modelApi.findModelByName(keyword, { page, size: this.PAGE_SIZE });
            const pageData = this.unwrapResult(response);
            const modelsData = Array.isArray(pageData?.content) ? pageData.content : [];

            if (!modelsData || !modelsData.length) {
                console.error("Invalid response format or empty models list");
                this.allModels = [];
                this.pageMeta = { totalPages: 0, totalElements: 0, number: 0 };
                this.renderModels();
                this.updatePaginationUI();
                return;
            }

            this.allModels = modelsData.map((item) => Model.constructFromObject(item));
            this.pageMeta = pageData || { totalPages: 1, totalElements: modelsData.length, number: 0 };
            this.currentPage = page;

            this.renderModels();
            this.updatePaginationUI();

        } catch (error) {
            this.handleApiError(error, "Lỗi tải danh sách models");
            alert("Lỗi tải danh sách models");
        }
    }

    /**
     * Render models lên bảng
     */
    renderModels() {
        this.modelsBody.innerHTML = "";

        if (this.allModels.length === 0) {
            this.modelsBody.innerHTML = `<tr><td colspan="6" style="text-align: center;">Không có dữ liệu</td></tr>`;
            return;
        }

        this.allModels.forEach(model => {
            const row = this.createModelRow(model);
            this.modelsBody.appendChild(row);
        });
    }

    /**
     * Tạo một row cho model
     */
    createModelRow(model) {
        const row = document.createElement("tr");
        
        // Format createdAt
        const createdAt = model.createdAt ? new Date(model.createdAt).toLocaleDateString('vi-VN') : 'N/A';
        
        row.innerHTML = `
            <td>${model.id || 'N/A'}</td>
            <td>${model.name}</td>
            <td>${model.description || "N/A"}</td>
            <td>${model.type}</td>
            <td>${createdAt}</td>
            <td>
                <button type="button" class="btn-view" data-action="versions">Versions</button>
                <button type="button" class="btn-edit" data-action="edit">Edit</button>
                <button type="button" class="btn-delete" data-action="delete">Delete</button>
            </td>
        `;

        const versionsBtn = row.querySelector('[data-action="versions"]');
        const editBtn = row.querySelector('[data-action="edit"]');
        const deleteBtn = row.querySelector('[data-action="delete"]');

        versionsBtn.addEventListener("click", () => this.viewVersions(model.id, model.name));
        editBtn.addEventListener("click", () => this.editModel(model.id));
        deleteBtn.addEventListener("click", () => this.deleteModel(model.id));

        return row;
    }

    /**
     * Mở modal thêm model
     */
    openAddModelModal() {
        this.modalTitle.innerText = "Thêm Model Mới";
        this.modelForm.reset();
        this.versionSearchInput.value = "";
        this.versionSearchTerm = "";
        this.formVersions = [Version.constructFromObject({ version: "", key: "" })];
        this.renderFormVersions();
        this.modelForm.dataset.mode = "add";
        this.openModal();
    }

    /**
     * Mở modal sửa model
     */
    async editModel(modelId) {
        try {
            this.applyAuthHeader();
            const response = await this.modelApi.findModelById(Number(modelId));
            const data = this.unwrapResult(response);
            if (!data) {
                alert("Không thể tải model");
                return;
            }

            const model = Model.constructFromObject(data);
            
            this.modalTitle.innerText = "Sửa Model";
            document.getElementById("modelId").value = model.id;
            document.getElementById("modelName").value = model.name;
            document.getElementById("modelType").value = model.type;
            document.getElementById("modelDescription").value = model.description;
            this.versionSearchInput.value = "";
            this.versionSearchTerm = "";
            this.formVersions = Array.isArray(model.versions) && model.versions.length
                ? model.versions.map((item) => Version.constructFromObject(item))
                : [Version.constructFromObject({ version: "", key: "" })];
            this.renderFormVersions();
            
            this.modelForm.dataset.mode = "edit";
            this.openModal();

        } catch (error) {
            this.handleApiError(error, "Lỗi tải thông tin model");
            alert("Lỗi tải thông tin model");
        }
    }

    /**
     * Xóa model
     */
    async deleteModel(modelId) {
        if (!confirm("Bạn có chắc chắn muốn xóa model này?")) return;

        try {
            this.applyAuthHeader();
            await this.modelApi.deleteModel(Number(modelId));
            alert("Xóa thành công");
            this.loadModels(this.currentPage);

        } catch (error) {
            this.handleApiError(error, "Lỗi xóa model");
            alert("Lỗi xóa model");
        }
    }

    /**
     * Xử lý submit form
     */
    async handleFormSubmit(e) {
        e.preventDefault();

        const mode = this.modelForm.dataset.mode;
        const modelId = document.getElementById("modelId").value;
        const modelName = document.getElementById("modelName").value;
        const modelType = document.getElementById("modelType").value;
        const modelDescription = document.getElementById("modelDescription").value;
        const modelVersions = this.collectVersionsFromForm();

        const modelData = Model.constructFromObject({
            id: mode === "edit" ? modelId : null,
            name: modelName,
            type: modelType,
            description: modelDescription,
            versions: modelVersions
        });

        if (!String(modelData.name || "").trim() || !String(modelData.type || "").trim()) {
            alert("Vui lòng điền đầy đủ thông tin");
            return;
        }

        try {
            this.applyAuthHeader();
            if (mode === "add") {
                await this.modelApi.createModel(modelData);
                alert("Thêm model thành công");
            } else {
                await this.modelApi.updateModel(Number(modelId), modelData);
                alert("Cập nhật model thành công");
            }

            this.closeModal();
            this.loadModels(this.currentPage);

        } catch (error) {
            this.handleApiError(error, "Lỗi lưu model");
            alert("Lỗi lưu model");
        }
    }

    /**
     * Tìm kiếm models
     */
    handleSearch(e) {
        clearTimeout(this.searchDebounceTimer);
        const searchTerm = e.target.value.trim();

        this.searchDebounceTimer = setTimeout(() => {
            this.currentSearchTerm = searchTerm;
            this.loadModels(0);
        }, 500);
    }

    /**
     * Xem versions của model
     */
    async viewVersions(modelId, modelName) {
        try {
            this.applyAuthHeader();
            const response = await this.versionApi.findVersionByModelId(Number(modelId));
            if (!response) {
                alert("Không thể tải versions");
                return;
            }

            const rawVersions = this.unwrapResult(response);
            const versions = Array.isArray(rawVersions)
                ? rawVersions.map((item) => Version.constructFromObject(item))
                : [];
            this.displayVersionsModal(modelId, modelName, versions);

        } catch (error) {
            this.handleApiError(error, "Lỗi tải versions");
            alert("Lỗi tải versions");
        }
    }

    /**
     * Hiển thị modal versions
     */
    displayVersionsModal(modelId, modelName, versions) {
        this.versionsViewTitle.textContent = `${modelName || "Model"} (ID: ${modelId})`;
        this.versionsList.innerHTML = "";

        if (!Array.isArray(versions) || versions.length === 0) {
            this.versionsEmptyState.hidden = false;
        } else {
            this.versionsEmptyState.hidden = true;
            versions.forEach((item) => {
                const createdAt = item.createdAt ? new Date(item.createdAt).toLocaleString("vi-VN") : "N/A";
                const card = document.createElement("article");
                card.className = "version-view-card";
                card.innerHTML = `
                    <div class="version-view-card__head">
                        <span class="version-view-card__title">${this.escapeHTML(item.version || "N/A")}</span>
                    </div>
                    <div class="version-view-card__body">
                        <div class="version-view-field">
                            <span class="version-view-field__label">Key</span>
                            <span class="version-view-field__value">${this.escapeHTML(item.key || "N/A")}</span>
                        </div>
                        <div class="version-view-field">
                            <span class="version-view-field__label">Ngày tạo</span>
                            <span class="version-view-field__value">${createdAt}</span>
                        </div>
                    </div>
                `;
                this.versionsList.appendChild(card);
            });
        }

        this.versionsModal.style.display = "flex";
    }

    /**
     * Mở modal
     */
    openModal() {
        if (this.modelModal) {
            this.modelModal.style.display = "flex";
        }
    }

    /**
     * Đóng modal
     */
    closeModal() {
        if (this.modelModal) {
            this.modelModal.style.display = "none";
        }
    }

    closeVersionsModal() {
        if (this.versionsModal) {
            this.versionsModal.style.display = "none";
        }
    }

    /**
     * Update pagination UI
     */
    updatePaginationUI() {
        const { totalPages, totalElements, number } = this.pageMeta;
        const humanPage = number + 1;
        const totalPg = Math.max(totalPages, 1);
        
        this.paginationInfo.textContent = 
            totalElements === 0
                ? "Không có kết quả"
                : `Trang ${humanPage} / ${totalPg} · ${totalElements} kết quả`;
        
        this.pagePrev.disabled = number <= 0;
        this.pageNext.disabled = number >= totalPages - 1 || totalPages === 0;
        this.paginationBar.hidden = totalPages <= 1;
    }

    /**
     * Trang tiếp theo
     */
    nextPage() {
        if (this.currentPage < this.pageMeta.totalPages - 1) {
            this.loadModels(this.currentPage + 1);
        }
    }

    /**
     * Trang trước
     */
    previousPage() {
        if (this.currentPage > 0) {
            this.loadModels(this.currentPage - 1);
        }
    }

    handleVersionSearch(e) {
        this.versionSearchTerm = e.target.value.trim().toLowerCase();
        this.renderFormVersions();
    }

    addVersionItem() {
        this.formVersions.push(Version.constructFromObject({ version: "", key: "" }));
        this.renderFormVersions();
    }

    removeVersionItem(index) {
        if (this.formVersions.length <= 1) {
            this.formVersions = [Version.constructFromObject({ version: "", key: "" })];
        } else {
            this.formVersions.splice(index, 1);
        }
        this.renderFormVersions();
    }

    updateVersionValue(index, field, value) {
        if (!this.formVersions[index]) {
            return;
        }
        this.formVersions[index][field] = value;
    }

    renderFormVersions() {
        this.versionsContainer.innerHTML = "";
        const keyword = (this.versionSearchTerm || "").trim().toLowerCase();
        const visibleItems = this.formVersions
            .map((item, index) => ({
                item,
                index,
                versionName: String(item.version || item.name || ""),
                versionKey: String(item.key || "")
            }))
            .filter(({ versionName, versionKey }) => {
                if (!keyword) {
                    return true;
                }
                return versionName.toLowerCase().includes(keyword);
            });

        if (visibleItems.length === 0) {
            this.versionsContainer.innerHTML = `<p class="versions-view__empty">Không có phiên bản phù hợp bộ lọc.</p>`;
            return;
        }

        visibleItems.forEach(({ item, index, versionName, versionKey }) => {
            const safeVersionName = this.escapeHTML(versionName);
            const safeVersionKey = this.escapeHTML(versionKey);

            const card = document.createElement("div");
            card.className = "version-item";
            card.innerHTML = `
                <div class="version-item__head">
                    <p class="version-item-title">${safeVersionName || `Phiên bản #${index + 1}`}</p>
                    <div class="version-item__toolbar">
                        <button type="button" class="version-btn version-btn--remove" data-action="remove" data-index="${index}" title="Xóa dòng">-</button>
                    </div>
                </div>
                <div class="version-item__fields">
                    <div class="form-group">
                        <label>Tên phiên bản</label>
                        <input type="text" data-action="edit" data-field="version" data-index="${index}" value="${safeVersionName}" placeholder="VD: v1.0.0">
                    </div>
                    <div class="form-group">
                        <label>Key</label>
                        <input type="text" data-action="edit" data-field="key" data-index="${index}" value="${safeVersionKey}" placeholder="API key / model key">
                    </div>
                </div>
            `;
            this.versionsContainer.appendChild(card);
        });

        this.versionsContainer.querySelectorAll("[data-action='remove']").forEach((btn) => {
            btn.addEventListener("click", () => {
                const index = Number(btn.dataset.index);
                this.removeVersionItem(index);
            });
        });

        this.versionsContainer.querySelectorAll("[data-action='edit']").forEach((input) => {
            input.addEventListener("input", (event) => {
                const index = Number(input.dataset.index);
                const field = input.dataset.field;
                this.updateVersionValue(index, field, event.target.value);
                if (field === "version") {
                    this.renderFormVersions();
                }
            });
        });
    }

    collectVersionsFromForm() {
        return this.formVersions
            .map((item) => ({
                id: item.id || null,
                version: (item.version || "").trim(),
                key: (item.key || "").trim(),
                modelId: item.modelId || null
            }))
            .filter((item) => item.version.length > 0 || item.key.length > 0);
    }

    escapeHTML(value) {
        return String(value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
}

// Global variable để gọi từ HTML
let modelsController;

// Khởi tạo controller khi DOM loaded
document.addEventListener("DOMContentLoaded", () => {
    modelsController = new ModelsController();
});
