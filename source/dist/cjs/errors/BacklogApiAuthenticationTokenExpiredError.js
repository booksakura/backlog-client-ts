"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAuthenticationTokenExpiredError = void 0;
const BacklogApiAuthenticationError_1 = require("./BacklogApiAuthenticationError");
class BacklogApiAuthenticationTokenExpiredError extends BacklogApiAuthenticationError_1.BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationTokenExpiredError",
        });
    }
}
exports.BacklogApiAuthenticationTokenExpiredError = BacklogApiAuthenticationTokenExpiredError;
//# sourceMappingURL=BacklogApiAuthenticationTokenExpiredError.js.map