"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAuthenticationError = void 0;
const BacklogApiError_1 = require("./BacklogApiError");
class BacklogApiAuthenticationError extends BacklogApiError_1.BacklogApiError {
    constructor(options) {
        var _a;
        super({
            response: options.response,
            error_details: options.error_details,
            message: (_a = options.message) !== null && _a !== void 0 ? _a : "BacklogApiAuthenticationError",
        });
    }
}
exports.BacklogApiAuthenticationError = BacklogApiAuthenticationError;
//# sourceMappingURL=BacklogApiAuthenticationError.js.map