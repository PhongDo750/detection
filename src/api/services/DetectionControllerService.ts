/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListFrameDetection } from '../models/ApiResponseListFrameDetection';
import type { DetectionRequest } from '../models/DetectionRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class DetectionControllerService {
    /**
     * @param requestBody
     * @returns ApiResponseListFrameDetection OK
     * @throws ApiError
     */
    public static detectionVideo(
        requestBody: DetectionRequest,
    ): CancelablePromise<ApiResponseListFrameDetection> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/detections',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
