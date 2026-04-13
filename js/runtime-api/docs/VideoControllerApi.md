# DetectionRuntimeApi.VideoControllerApi

All URIs are relative to *http://localhost:8888*

Method | HTTP request | Description
------------- | ------------- | -------------
[**saveVideo**](VideoControllerApi.md#saveVideo) | **POST** /api/v1/video/save | 



## saveVideo

> ApiResponseVideoEntity saveVideo(authorization, opts)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.VideoControllerApi();
let authorization = "authorization_example"; // String | 
let opts = {
  'saveVideoRequest': new DetectionRuntimeApi.SaveVideoRequest() // SaveVideoRequest | 
};
apiInstance.saveVideo(authorization, opts).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **authorization** | **String**|  | 
 **saveVideoRequest** | [**SaveVideoRequest**](SaveVideoRequest.md)|  | [optional] 

### Return type

[**ApiResponseVideoEntity**](ApiResponseVideoEntity.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*

