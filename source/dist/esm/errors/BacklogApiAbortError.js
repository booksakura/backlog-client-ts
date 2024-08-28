import { BacklogError } from "./BacklogError";
export class BacklogApiAbortError extends BacklogError {
    url;
    options;
    constructor(options) {
        super("BacklogApiAbortError");
        this.url = options.url;
        this.options = options.options;
    }
}
//# sourceMappingURL=BacklogApiAbortError.js.map