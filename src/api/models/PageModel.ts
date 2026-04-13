/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { Model } from './Model';
import type { Pageablenull } from './Pageablenull';
import type { Sortnull } from './Sortnull';
export type PageModel = {
    totalPages?: number;
    totalElements?: number;
    size?: number;
    content?: Array<Model>;
    number?: number;
    sort?: Sortnull;
    numberOfElements?: number;
    first?: boolean;
    last?: boolean;
    pageable?: Pageablenull;
    empty?: boolean;
};

