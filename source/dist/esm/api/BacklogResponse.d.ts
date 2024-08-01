import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogResponse as BacklogResponseContract } from "../contracts/api/BacklogResponse";
export declare class BacklogResponse<T extends object> implements BacklogResponseContract<T> {
    private options;
    constructor(options: {
        request: {
            url: URL;
            options: BacklogRequestOption;
        };
        response: BacklogHttpResponse;
        data: T;
    });
    data(): T;
    getResponse(): BacklogHttpResponse;
}
