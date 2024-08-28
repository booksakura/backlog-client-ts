import { BacklogError } from "./BacklogError";
export class BacklogApiBaseError extends BacklogError {
    options;
    response;
    constructor(options) {
        super(options.message);
        this.options = options;
        this.response = options.response;
    }
}
//# sourceMappingURL=BacklogApiBaseError.js.map