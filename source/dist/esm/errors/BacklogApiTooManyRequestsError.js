import { BacklogApiError } from "./BacklogApiError";
export class BacklogApiTooManyRequestsError extends BacklogApiError {
    constructor(options) {
        super({
            response: options.response,
            error_details: options.error_details,
            message: "BacklogApiTooManyRequestsError",
        });
    }
}
//# sourceMappingURL=BacklogApiTooManyRequestsError.js.map