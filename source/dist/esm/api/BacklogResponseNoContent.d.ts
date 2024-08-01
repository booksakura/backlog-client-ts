import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponseNoContent as BacklogResponseNoContentContract } from "../contracts/api/BacklogResponseNoContent";
export declare class BacklogResponseNoContent implements BacklogResponseNoContentContract {
    private options;
    constructor(options: {
        response: BacklogHttpResponse;
    });
    getStatus(): number;
}
