/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListVersionEntity } from '../models/ApiResponseListVersionEntity';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class VersionControllerService {
    /**
     * @param modelId
     * @returns ApiResponseListVersionEntity OK
     * @throws ApiError
     */
    public static findVersionByModelId(
        modelId: number,
    ): CancelablePromise<ApiResponseListVersionEntity> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/versions/{modelId}',
            path: {
                'modelId': modelId,
            },
        });
    }
}
