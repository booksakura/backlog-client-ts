import { BacklogApiBaseError } from "./BacklogApiBaseError";
export class BacklogApiError extends BacklogApiBaseError {
    error_details;
    constructor(options) {
        super({
            response: options.response,
            message: options.message ?? "BacklogApiError",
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