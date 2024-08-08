import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";
import { BacklogError } from "./BacklogError";
export declare class BacklogApiAbortError extends BacklogError {
    readonly url: string | URL;
    readonly options: BacklogRequestOption;
    constructor(options: {
        readonly url: string | URL;
        readonly options: BacklogRequestOption;
    });
}
