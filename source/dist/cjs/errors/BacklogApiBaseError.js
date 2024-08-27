"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiBaseError = void 0;
const BacklogError_1 = require("./BacklogError");
class BacklogApiBaseError extends BacklogError_1.BacklogError {
    options;
    response;
    constructor(options) {
        super(options.message);
        this.options = options;
        this.response = options.response;
    }
}
exports.BacklogApiBaseError = BacklogApiBaseError;
//# sourceMappingURL=BacklogApiBaseError.js.map