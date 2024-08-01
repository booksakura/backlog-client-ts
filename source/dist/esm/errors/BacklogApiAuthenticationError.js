import { BacklogApiError } from "./BacklogApiError";
export class BacklogApiAuthenticationError extends BacklogApiError {
    constructor(options) {
        var _a;
        super({
            response: options.response,
            error_details: options.error_details,
            message: (_a = options.message) !== null && _a !== void 0 ? _a : "BacklogApiAuthenticationError",
        });
    }
}
//# sourceMappingURL=BacklogApiAuthenticationError.js.map