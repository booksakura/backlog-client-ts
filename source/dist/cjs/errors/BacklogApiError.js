"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiError = void 0;
const BacklogApiBaseError_1 = require("./BacklogApiBaseError");
class BacklogApiError extends BacklogApiBaseError_1.BacklogApiBaseError {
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
exports.BacklogApiError = BacklogApiError;
//# sourceMappingURL=BacklogApiError.js.map