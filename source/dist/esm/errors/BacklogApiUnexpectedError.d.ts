import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import { BacklogApiBaseError } from "./BacklogApiBaseError";
export declare class BacklogApiUnexpectedError extends BacklogApiBaseError {
    constructor(options: {
        response: BacklogHttpResponse;
    });
}
