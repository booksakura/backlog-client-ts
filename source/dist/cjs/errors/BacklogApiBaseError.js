"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiBaseError = void 0;
class BacklogApiBaseError extends Error {
    constructor(options) {
        super(options.message);
        this.options = options;
        this.response = options.response;
    }
}
exports.BacklogApiBaseError = BacklogApiBaseError;
//# sourceMappingURL=BacklogApiBaseError.js.map