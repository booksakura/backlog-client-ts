"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAuthenticationInvalidTokenError = void 0;
const BacklogApiAuthenticationError_1 = require("./BacklogApiAuthenticationError");
class BacklogApiAuthenticationInvalidTokenError extends BacklogApiAuthenticationError_1.BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationInvalidTokenError",
        });
    }
}
exports.BacklogApiAuthenticationInvalidTokenError = BacklogApiAuthenticationInvalidTokenError;
//# sourceMappingURL=BacklogApiAuthenticationInvalidTokenError.js.map