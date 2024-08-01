export class BacklogApiAbortError extends Error {
    constructor(options) {
        super("BacklogApiAbortError");
        this.url = options.url;
        this.options = options.options;
    }
}
//# sourceMappingURL=BacklogApiAbortError.js.map