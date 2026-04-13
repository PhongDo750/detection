/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ApiResponseListVersion } from '../models/ApiResponseListVersion';
import type { ApiResponseModel } from '../models/ApiResponseModel';
import type { ApiResponseObject } from '../models/ApiResponseObject';
import type { ApiResponsePageModel } from '../models/ApiResponsePageModel';
import type { Model } from '../models/Model';
import type { ModelEntity } from '../models/ModelEntity';
import type { Pageable } from '../models/Pageable';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ModelControllerService {
    /**
     * @param modelId
     * @returns ApiResponseModel OK
     * @throws ApiError
     */
    public static findModelById(
        modelId: number,
    ): CancelablePromise<ApiResponseModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/models/{modelId}',
            path: {
                'modelId': modelId,
            },
        });
    }
    /**
     * @param modelId
     * @param requestBody
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static updateModel(
        modelId: number,
        requestBody: Model,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/api/v1/models/{modelId}',
            path: {
                'modelId': modelId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param pageable
     * @returns ModelEntity OK
     * @throws ApiError
     */
    public static findAllModel(
        pageable: Pageable,
    ): CancelablePromise<Array<ModelEntity>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/models',
            query: {
                'pageable': pageable,
            },
        });
    }
    /**
     * @param requestBody
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static createModel(
        requestBody: Model,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/api/v1/models',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * @param name
     * @param modelId
     * @returns ApiResponseListVersion OK
     * @throws ApiError
     */
    public static findAllVersion(
        name: string,
        modelId: number,
    ): CancelablePromise<ApiResponseListVersion> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/models/version/{name}/{modelId}',
            path: {
                'name': name,
                'modelId': modelId,
            },
        });
    }
    /**
     * @param name
     * @param page Zero-based page index (0..N)
     * @param size The size of the page to be returned
     * @param sort Sorting criteria in the format: property,(asc|desc). Default sort order is ascending. Multiple sort criteria are supported.
     * @returns ApiResponsePageModel OK
     * @throws ApiError
     */
    public static findModelByName(
        name: string,
        page?: any,
        size?: any,
        sort?: Array<any>,
    ): CancelablePromise<ApiResponsePageModel> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/api/v1/models/name/{name}',
            path: {
                'name': name,
            },
            query: {
                'page': page,
                'size': size,
                'sort': sort,
            },
        });
    }
    /**
     * @param id
     * @returns ApiResponseObject OK
     * @throws ApiError
     */
    public static deleteModel(
        id: number,
    ): CancelablePromise<ApiResponseObject> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/api/v1/models/{id}',
            path: {
                'id': id,
            },
        });
    }
}
