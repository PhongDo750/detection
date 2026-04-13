# DetectionRuntimeApi.UserControllerApi

All URIs are relative to *http://localhost:8888*

Method | HTTP request | Description
------------- | ------------- | -------------
[**login**](UserControllerApi.md#login) | **POST** /api/v1/users/log-in | 
[**signUp**](UserControllerApi.md#signUp) | **POST** /api/v1/users/sign-up | 



## login

> ApiResponseTokenResponse login(userRequest)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.UserControllerApi();
let userRequest = new DetectionRuntimeApi.UserRequest(); // UserRequest | 
apiInstance.login(userRequest).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userRequest** | [**UserRequest**](UserRequest.md)|  | 

### Return type

[**ApiResponseTokenResponse**](ApiResponseTokenResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*


## signUp

> ApiResponseObject signUp(userRequest)



### Example

```javascript
import DetectionRuntimeApi from 'detection-runtime-api';

let apiInstance = new DetectionRuntimeApi.UserControllerApi();
let userRequest = new DetectionRuntimeApi.UserRequest(); // UserRequest | 
apiInstance.signUp(userRequest).then((data) => {
  console.log('API called successfully. Returned data: ' + data);
}, (error) => {
  console.error(error);
});

```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **userRequest** | [**UserRequest**](UserRequest.md)|  | 

### Return type

[**ApiResponseObject**](ApiResponseObject.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: */*

