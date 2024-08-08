import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import { BacklogError } from "./BacklogError";
export declare class BacklogApiBaseError extends BacklogError {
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
