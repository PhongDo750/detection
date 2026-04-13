# 🏗️ Traffic Sign Detection - Architecture & Project Structure

## 📁 Cấu Trúc Dự Án (MVC Pattern)

```
detection_fe/
├── index.html              # Trang redirect (login hoặc home)
├── login.html              # Trang đăng nhập
├── home.html               # Trang chủ (chọn model & version)
├── upload.html             # Trang upload video
├── result.html             # Trang hiển thị kết quả
├── models.html             # Trang quản lý models
│
├── css/                    # Cascading Style Sheets
│   ├── login.css
│   ├── home.css
│   ├── upload.css
│   ├── result.css
│   └── models.css
│
└── js/
    ├── models/             # ✨ ENTITIES / DATA MODELS
    │   ├── Model.js              # Mô hình AI
    │   ├── Version.js            # Phiên bản mô hình
    │   ├── Detection.js          # Kết quả detection
    │   ├── FrameDetection.js     # Detection per frame
    │   ├── FrameDetectionDetail.js # Chi tiết detection
    │   └── TrafficSign.js        # Biểu tượng giao thông
    │
    └── controllers/        # 🎮 CONTROLLERS / BUSINESS LOGIC
        ├── BaseController.js      # Base class (API, Auth, Helpers)
        ├── LoginController.js     # Quản lý đăng nhập
        ├── HomeController.js      # Quản lý home page
        ├── UploadController.js    # Quản lý upload & detection
        ├── ResultController.js    # Quản lý hiển thị kết quả
        └── ModelsController.js    # Quản lý models & versions
```

---

## 🎯 Design Pattern: MVC (Model - View - Controller)

### 1. **MODEL** (Entities)
Các class định nghĩa cấu trúc dữ liệu và map API responses:
- **Mục đích**: Đại diện cho các thực thể từ Database
- **Features**:
  - Constructor: Khởi tạo từ raw data (camelCase/snake_case)
  - `fromAPI()`: Map single API response → Entity
  - `fromAPIArray()`: Map multiple API responses → Array<Entity>
  - `toJSON()`: Convert Entity → JSON để gửi server
  - `isValid()`: Validate dữ liệu trước khi lưu

**Ví dụ - Model.js**:
```javascript
// Server trả về snake_case
const apiResponse = {
    id: 1,
    name: "YOLOv5",
    type: "detection",
    description: "...",
    versions: []
};

// Map thành Entity
const model = Model.fromAPI(apiResponse);

// Sử dụng camelCase
console.log(model.name, model.type);

// Gửi lại server
fetch("/api/v1/models", {
    method: "POST",
    body: JSON.stringify(model.toJSON())
});
```

---

### 2. **VIEW** (HTML/CSS)
Chỉ là giao diện - không chứa logic:
- **HTML**: Cấu trúc trang (elements, inputs, buttons)
- **CSS**: Styling
- **JavaScript**: Được load từ Controllers (không có logic ở HTML)

---

### 3. **CONTROLLER** (Business Logic)
Xử lý logic từ View → API → Model → View:

#### **BaseController** (Base Class)
```javascript
class BaseController {
    checkAuth()              // Kiểm tra login
    fetchWithAuth()          // Fetch API + auth header
    get/post/put/delete()   // HTTP methods
    postFormData()           // Upload file
}
```

#### **LoginController**
- Xử lý form đăng nhập
- Lưu token vào localStorage
- Redirect tới home page

#### **HomeController**
- Load danh sách models từ API
- Map thành Model entities
- Load versions khi chọn model
- Map thành Version entities
- Lưu selected model/version → upload.html

#### **UploadController**
- Kiểm tra user đã select model/version
- Upload video lên server
- Gửi detection request
- Lưu kết quả → localStorage
- Redirect tới result.html

#### **ResultController**
- Load kết quả từ localStorage
- Map raw data → FrameDetection entities
- Render kết quả lên UI
- Support export kết quả (future)

#### **ModelsController**
- Load danh sách models (pagination)
- Map thành Model entities
- Create/Read/Update/Delete models
- Load versions của model
- Map thành Version entities

---

## 🔄 Flow Ứng Dụng

### Đăng Nhập
```
index.html → check token → login.html
                              ↓
                         LoginController
                              ↓
                      POST /api/v1/users/log-in
                              ↓
                      lưu token → home.html
```

### Nhận Dạng Video
```
home.html → HomeController
    ↓
Load models [Model.fromAPIArray()]
    ↓
User chọn model
    ↓
Load versions [Version.fromAPIArray()]
    ↓
User chọn version → lưu localStorage
    ↓
upload.html → UploadController
    ↓
Upload video → POST /api/v1/video/save
    ↓
Detection → POST /api/v1/detection/detect
    ↓
Lưu kết quả → result.html
    ↓
ResultController [FrameDetection.fromAPIArray()]
    ↓
Hiển thị kết quả
```

### Quản Lý Models
```
home.html → ModelsController → models.html
    ↓
Load models [Model.fromAPIArray()]
    ↓
Render bảng models
    ↓
User add/edit/delete → CRUD API
    ↓
Map responses → Model entities
    ↓
Refresh danh sách
```

---

## 🛠️ Các Utility Functions

### BaseController Helper Methods

```javascript
// Authentication
checkAuth()                          // Check token exists

// HTTP Requests
await get(endpoint)                  // GET request
await post(endpoint, data)          // POST with JSON
await put(endpoint, data)           // PUT with JSON
await delete(endpoint)              // DELETE request
await postFormData(endpoint, fd)    // POST FormData (file upload)

// Database
fetchWithAuth(url, options)         // Fetch with Authorization header
```

---

## 📝 Các Dữ Liệu Lưu Trữ (localStorage)

| Key | Giá Trị | Dùng Ở |
|-----|--------|--------|
| `accessToken` | JWT token | Tất cả API calls |
| `selectedModelId` | ID mô hình | upload.html |
| `selectedVersionId` | ID phiên bản | upload.html |
| `selectedModelName` | Tên model | upload.html hiển thị |
| `selectedVersionName` | Tên version | upload.html hiển thị |
| `videoId` | ID video uploaded | upload.html → result.html |
| `detectionResult` | JSON kết quả | result.html hiển thị |

---

## ✨ Lợi Ích của MVC Pattern

| Lợi Ích | Chi Tiết |
|--------|---------|
| **Tách biệt Logic** | Model, View, Controller sạch sẽ |
| **Dễ Maintain** | Mỗi file có trách nhiệm rõ ràng |
| **Tái Sử Dụng** | BaseController dùng cho tất cả controllers |
| **Unit Test** | Dễ test từng component |
| **Cố Gắng Mở Rộng** | Thêm feature không ảnh hưởng phần khác |
| **API Mapping** | Entities tự động map snake_case → camelCase |

---

## 🚀 Cách Thêm Feature Mới

**Ví dụ: Thêm trang "Export Results as CSV"**

### 1. Tạo Model nếu cần
```javascript
// js/models/ExportResult.js
class ExportResult {
    constructor(data = {}) {
        this.filename = data.filename || "";
        this.format = data.format || "csv";
        this.detectionId = data.detectionId || null;
    }
    // ... fromAPI, toJSON, isValid
}
```

### 2. Tạo HTML
```html
<!-- export.html -->
<button id="exportBtn">Export</button>
<select id="formatSelect">
    <option value="csv">CSV</option>
    <option value="json">JSON</option>
</select>
```

### 3. Tạo Controller
```javascript
// js/controllers/ExportController.js
class ExportController extends BaseController {
    constructor() {
        super();
        this.exportBtn = document.getElementById("exportBtn");
        this.formatSelect = document.getElementById("formatSelect");
        
        this.exportBtn.addEventListener("click", () => this.handleExport());
    }
    
    async handleExport() {
        const format = this.formatSelect.value;
        const detectionId = localStorage.getItem("selectedDetectionId");
        
        const exportData = new ExportResult({
            format: format,
            detectionId: detectionId
        });
        
        const response = await this.post("/api/v1/export", exportData.toJSON());
        // ... handle response
    }
}
```

### 4. Load trong HTML
```html
<script src="js/models/ExportResult.js"></script>
<script src="js/controllers/BaseController.js"></script>
<script src="js/controllers/ExportController.js"></script>
```

---

## 🔒 Authentication & Authorization

- **Token**: Lưu trong `localStorage` sau login
- **Expired Token**: Tất cả controllers detect 401/403 → redirect login
- **API Headers**: `Authorization: Bearer ${token}`

---

## 🐛 Debugging Tips

1. **Kiểm tra Token**:
   ```javascript
   console.log(localStorage.getItem("accessToken"));
   ```

2. **Kiểm tra API Response**:
   ```javascript
   const response = await this.get("/api/v1/models");
   console.log(response);
   ```

3. **Kiểm tra Entity Mapping**:
   ```javascript
   const models = Model.fromAPIArray(response.result);
   console.log(models[0].name); // phải là camelCase
   ```

4. **DevTools Network Tab**: Kiểm tra API requests/responses

---

## 📚 Tài Liệu Entities

### Model
- `id`: Model ID
- `name`: Model Name
- `type`: Model Type (detection, classification, etc.)
- `description`: Mô tả mô hình
- `versions`: Array<Version>

### Version
- `id`: Version ID
- `version`: Số version
- `key`: Version key/identifier
- `modelId`: Belong to which model
- `createdAt`: Ngày tạo

### Detection
- `id`: Detection ID
- `versionId`: Which version used
- `videoId`: Which video detected
- `createdAt`: Ngày detection

### FrameDetection
- `id`: Frame Detection ID
- `frameIndex`: Frame số mấy
- `urlImage`: URL của frame image
- `detectionId`: Belong to which detection
- `details`: Array<FrameDetectionDetail>

### FrameDetectionDetail
- `id`: Detail ID
- `label`: Nhãn phát hiện
- `confidence`: Độ tin cậy (0-1)
- `bboxX, bboxY, bboxW, bboxH`: Bounding box
- `origImageWidth, origImageHeight`: Kích thước ảnh gốc
- `frameDetectionId`: Belong to which frame
- `trafficSignId`: Liên kết traffic sign

### TrafficSign
- `id`: Traffic Sign ID
- `nameVi`: Tên tiếng Việt
- `nameEn`: Tên tiếng Anh
- `code`: Mã biển báo
- `description`: Mô tả

---

**Cuối cùng**: Tất cả code đều tuân theo MVC pattern, dễ maintain, test, và mở rộng! 🎉
