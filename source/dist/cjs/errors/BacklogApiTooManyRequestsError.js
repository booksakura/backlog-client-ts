"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiTooManyRequestsError = void 0;
const BacklogApiError_1 = require("./BacklogApiError");
class BacklogApiTooManyRequestsError extends BacklogApiError_1.BacklogApiError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiTooManyRequestsError",
        });
    }
}
exports.BacklogApiTooManyRequestsError = BacklogApiTooManyRequestsError;
//# sourceMappingURL=BacklogApiTooManyRequestsError.js.map