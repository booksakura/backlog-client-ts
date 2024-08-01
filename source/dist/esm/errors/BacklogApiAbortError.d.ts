import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
export declare class BacklogApiAbortError extends Error {
    readonly url: string | URL;
    readonly options: BacklogRequestOption;
    constructor(options: {
        readonly url: string | URL;
        readonly options: BacklogRequestOption;
    });
}
