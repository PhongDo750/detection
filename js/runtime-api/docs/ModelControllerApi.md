# DetectionRuntimeApi.ModelControllerApi

All URIs are relative to *http://localhost:8888*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createModel**](ModelControllerApi.md#createModel) | **POST** /api/v1/models | 
[**deleteModel**](ModelControllerApi.md#deleteModel) | **DELETE** /api/v1/models/{id} | 
[**findAllModel**](ModelControllerApi.md#findAllModel) | **GET** /api/v1/models | 
[**findAllVersion**](ModelControllerApi.md#findAllVersion) | **GET** /api/v1/models/version/{name}/{modelId} | 
[**findModelById**](ModelControllerApi.md#findModelById) | **GET** /api/v1/models/{modelId} | 
[**findModelByName**](ModelControllerApi.md#findModelByName) | **GET** /api/v1/models/name/{name} | 
[**updateModel**](ModelControllerApi.md#updateModel) | **PUT** /api/v1/models/{modelId} | 



## createModel

> ApiResponseObject createModel(model)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let model = new DetectionRuntimeApi.Model(); // Model | 
apiInstance.createModel(model).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **model** | [**Model**](Model.md)|  | 

### Return type

[**ApiResponseObject**](ApiResponseObject.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*


## deleteModel

> ApiResponseObject deleteModel(id)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let id = 789; // Number | 
apiInstance.deleteModel(id).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **id** | **Number**|  | 

### Return type

[**ApiResponseObject**](ApiResponseObject.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*


## findAllModel

> [ModelEntity] findAllModel(pageable)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let pageable = new DetectionRuntimeApi.Pageable(); // Pageable | 
apiInstance.findAllModel(pageable).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **pageable** | [**Pageable**](.md)|  | 

### Return type

[**[ModelEntity]**](ModelEntity.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*


## findAllVersion

> ApiResponseListVersion findAllVersion(name, modelId)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let name = "name_example"; // String | 
let modelId = 789; // Number | 
apiInstance.findAllVersion(name, modelId).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **name** | **String**|  | 
 **modelId** | **Number**|  | 

### Return type

[**ApiResponseListVersion**](ApiResponseListVersion.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*


## findModelById

> ApiResponseModel findModelById(modelId)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let modelId = 789; // Number | 
apiInstance.findModelById(modelId).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **modelId** | **Number**|  | 

### Return type

[**ApiResponseModel**](ApiResponseModel.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*


## findModelByName

> ApiResponsePageModel findModelByName(name, opts)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let name = "name_example"; // String | 
let opts = {
  'page': null, // Object | Zero-based page index (0..N)
  'size': null, // Object | The size of the page to be returned
  'sort': [null] // [Object] | Sorting criteria in the format: property,(asc|desc). Default sort order is ascending. Multiple sort criteria are supported.
};
apiInstance.findModelByName(name, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **name** | **String**|  | 
 **page** | [**Object**](.md)| Zero-based page index (0..N) | [optional] 
 **size** | [**Object**](.md)| The size of the page to be returned | [optional] 
 **sort** | [**[Object]**](Object.md)| Sorting criteria in the format: property,(asc|desc). Default sort order is ascending. Multiple sort criteria are supported. | [optional] 

### Return type

[**ApiResponsePageModel**](ApiResponsePageModel.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*


## updateModel

> ApiResponseObject updateModel(modelId, model)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.ModelControllerApi();
let modelId = 789; // Number | 
let model = new DetectionRuntimeApi.Model(); // Model | 
apiInstance.updateModel(modelId, model).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **modelId** | **Number**|  | 
 **model** | [**Model**](Model.md)|  | 

### Return type

[**ApiResponseObject**](ApiResponseObject.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*

