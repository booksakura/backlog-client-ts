import { BacklogApiError } from "./BacklogApiError";
export class BacklogApiAuthenticationError extends BacklogApiError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: options.message ?? "BacklogApiAuthenticationError",
        });
    }
}
//# sourceMappingURL=BacklogApiAuthenticationError.js.map