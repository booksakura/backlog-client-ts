"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogResponseNoContent = void 0;
class BacklogResponseNoContent {
    options;
    constructor(options) {
        this.options = options;
    }
    getStatus() {
        return this.options.response.getStatus();
    }
}
exports.BacklogResponseNoContent = BacklogResponseNoContent;
//# sourceMappingURL=BacklogResponseNoContent.js.map