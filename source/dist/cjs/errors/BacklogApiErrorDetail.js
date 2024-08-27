"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogApiErrorDetail = void 0;
class BacklogApiErrorDetail {
    message;
    code;
    moreInfo;
    constructor(options) {
        this.message = options.message;
        this.code = options.code;
        this.moreInfo = options.moreInfo;
    }
    toString() {
        return `${this.code}:${this.message}:${this.moreInfo}`;
    }
}
exports.BacklogApiErrorDetail = BacklogApiErrorDetail;
//# sourceMappingURL=BacklogApiErrorDetail.js.map