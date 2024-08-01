import { BacklogApiBaseError } from "./BacklogApiBaseError";
export class BacklogApiError extends BacklogApiBaseError {
    constructor(options) {
        var _a;
        super({
            response: options.response,
            message: (_a = options.message) !== null && _a !== void 0 ? _a : "BacklogApiError",
        });
        this.error_details = options.error_details;
    }
    getErrors() {
        return this.error_details;
    }
    firstError() {
        return this.error_details[0];
    }
    toString() {
        return this.firstError().toString();
    }
}
//# sourceMappingURL=BacklogApiError.js.map