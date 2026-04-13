# DetectionRuntimeApi.VersionControllerApi

All URIs are relative to *http://localhost:8888*

Method | HTTP request | Description
------------- | ------------- | -------------
[**findVersionByModelId**](VersionControllerApi.md#findVersionByModelId) | **GET** /api/v1/versions/{modelId} | 



## findVersionByModelId

> ApiResponseListVersionEntity findVersionByModelId(modelId)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.VersionControllerApi();
let modelId = 789; // Number | 
apiInstance.findVersionByModelId(modelId).then((data) => {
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

[**ApiResponseListVersionEntity**](ApiResponseListVersionEntity.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: */*

