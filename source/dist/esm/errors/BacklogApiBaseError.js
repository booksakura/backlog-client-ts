export class BacklogApiBaseError extends Error {
    constructor(options) {
        super(options.message);
        this.options = options;
        this.response = options.response;
    }
}
//# sourceMappingURL=BacklogApiBaseError.js.map