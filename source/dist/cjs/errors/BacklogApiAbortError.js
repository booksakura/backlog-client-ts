"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiAbortError = void 0;
const BacklogError_1 = require("./BacklogError");
class BacklogApiAbortError extends BacklogError_1.BacklogError {
    url;
    options;
    constructor(options) {
        super("BacklogApiAbortError");
        this.url = options.url;
        this.options = options.options;
    }
}
exports.BacklogApiAbortError = BacklogApiAbortError;
//# sourceMappingURL=BacklogApiAbortError.js.map