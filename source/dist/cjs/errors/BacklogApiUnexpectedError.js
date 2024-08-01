"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiUnexpectedError = void 0;
const BacklogApiBaseError_1 = require("./BacklogApiBaseError");
class BacklogApiUnexpectedError extends BacklogApiBaseError_1.BacklogApiBaseError {
    constructor(options) {
        super({
            response: options.response,
            message: "BacklogApiUnexpectedError",
        });
    }
}
exports.BacklogApiUnexpectedError = BacklogApiUnexpectedError;
//# sourceMappingURL=BacklogApiUnexpectedError.js.map