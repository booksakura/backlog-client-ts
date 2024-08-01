export class BacklogApiErrorDetail {
    constructor(options) {
        this.message = options.message;
        this.code = options.code;
        this.moreInfo = options.moreInfo;
    }
    toString() {
        return `${this.code}:${this.message}:${this.moreInfo}`;
    }
}
//# sourceMappingURL=BacklogApiErrorDetail.js.map