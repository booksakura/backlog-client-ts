"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiError = void 0;
const BacklogApiBaseError_1 = require("./BacklogApiBaseError");
class BacklogApiError extends BacklogApiBaseError_1.BacklogApiBaseError {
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
exports.BacklogApiError = BacklogApiError;
//# sourceMappingURL=BacklogApiError.js.map