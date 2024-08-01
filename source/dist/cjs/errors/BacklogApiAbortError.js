"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAbortError = void 0;
class BacklogApiAbortError extends Error {
    constructor(options) {
        super("BacklogApiAbortError");
        this.url = options.url;
        this.options = options.options;
    }
}
exports.BacklogApiAbortError = BacklogApiAbortError;
//# sourceMappingURL=BacklogApiAbortError.js.map