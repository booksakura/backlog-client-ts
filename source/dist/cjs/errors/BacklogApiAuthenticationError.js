"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAuthenticationError = void 0;
const BacklogApiError_1 = require("./BacklogApiError");
class BacklogApiAuthenticationError extends BacklogApiError_1.BacklogApiError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: options.message ?? "BacklogApiAuthenticationError",
        });
    }
}
exports.BacklogApiAuthenticationError = BacklogApiAuthenticationError;
//# sourceMappingURL=BacklogApiAuthenticationError.js.map