import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
export declare class BacklogApiBaseError extends Error {
    protected readonly options: {
        readonly response: BacklogHttpResponse;
        readonly message: string;
    };
    readonly response: BacklogHttpResponse;
    constructor(options: {
        readonly response: BacklogHttpResponse;
        readonly message: string;
    });
}
