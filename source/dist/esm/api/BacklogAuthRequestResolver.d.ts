import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogRequestBody, BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import type { BacklogRequestResolver as BacklogRequestResolverContract, RequestData } from "../contracts/api/BacklogRequestResolver";
export declare class BacklogAuthRequestResolver implements BacklogRequestResolverContract {
    private options;
    constructor(options: {
        config: BacklogConfig;
    });
    resolve(options: {
        path: string;
        options: BacklogRequestOption;
        query?: URLSearchParams;
        body?: BacklogRequestBody;
    }): RequestData;
    private createUrl;
}
