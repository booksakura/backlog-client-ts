import { BacklogApiBaseError } from "./BacklogApiBaseError";
export class BacklogApiUnexpectedError extends BacklogApiBaseError {
    constructor(options) {
        super({
            response: options.response,
            message: "BacklogApiUnexpectedError",
        });
    }
}
//# sourceMappingURL=BacklogApiUnexpectedError.js.map