/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseObject } from '../models/ApiResponseObject';
import type { ApiResponseTokenResponse } from '../models/ApiResponseTokenResponse';
import type { UserRequest } from '../models/UserRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class UserControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static signUp(
        requestBody: UserRequest,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/users/sign-up',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseTokenResponse OK
     * @throws ApiError
     */
    public static login(
        requestBody: UserRequest,
    ): CancelablePromise<ApiResponseTokenResponse> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/users/log-in',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
