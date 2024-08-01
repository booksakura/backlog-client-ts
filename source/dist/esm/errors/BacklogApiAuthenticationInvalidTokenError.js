import { BacklogApiAuthenticationError } from "./BacklogApiAuthenticationError";
export class BacklogApiAuthenticationInvalidTokenError extends BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationInvalidTokenError",
        });
    }
}
//# sourceMappingURL=BacklogApiAuthenticationInvalidTokenError.js.map