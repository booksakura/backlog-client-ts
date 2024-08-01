import { BacklogApiAuthenticationError } from "./BacklogApiAuthenticationError";
export class BacklogApiAuthenticationTokenExpiredError extends BacklogApiAuthenticationError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiAuthenticationTokenExpiredError",
        });
    }
}
//# sourceMappingURL=BacklogApiAuthenticationTokenExpiredError.js.map