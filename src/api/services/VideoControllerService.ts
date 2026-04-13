/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseVideoEntity } from '../models/ApiResponseVideoEntity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class VideoControllerService {
    /**
     * @param authorization
     * @param requestBody
     * @returns ApiResponseVideoEntity OK
     * @throws ApiError
     */
    public static saveVideo(
        authorization: string,
        requestBody?: {
            file: Blob;
        },
    ): CancelablePromise<ApiResponseVideoEntity> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/video/save',
            headers: {
                'Authorization': authorization,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
