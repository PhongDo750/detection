# DetectionRuntimeApi.DetectionControllerApi

All URIs are relative to *http://localhost:8888*

Method | HTTP request | Description
------------- | ------------- | -------------
[**detectionVideo**](DetectionControllerApi.md#detectionVideo) | **POST** /api/v1/detections | 



## detectionVideo

> ApiResponseListFrameDetection detectionVideo(detectionRequest)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.DetectionControllerApi();
let detectionRequest = new DetectionRuntimeApi.DetectionRequest(); // DetectionRequest | 
apiInstance.detectionVideo(detectionRequest).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **detectionRequest** | [**DetectionRequest**](DetectionRequest.md)|  | 

### Return type

[**ApiResponseListFrameDetection**](ApiResponseListFrameDetection.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*

