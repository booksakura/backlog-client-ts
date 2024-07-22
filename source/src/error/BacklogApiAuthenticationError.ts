import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import {
	BacklogApiError,
	type BacklogApiErrorDetailList,
} from "./BacklogApiError";

export class BacklogApiAuthenticationError extends BacklogApiError {
	constructor(options: {
		response: BacklogHttpResponse;
		error_details: BacklogApiErrorDetailList;
		message?: string;
	}) {
		super({
			response: options.response,
			error_details: options.error_details,
			message: options.message ?? "BacklogApiAuthenticationError",
		});
	}
}

export class BacklogApiAuthenticationInvalidTokenError extends BacklogApiAuthenticationError {
	constructor(options: {
		response: BacklogHttpResponse;
		error_details: BacklogApiErrorDetailList;
	}) {
		super({
			response: options.response,
			error_details: options.error_details,
			message: "BacklogApiAuthenticationInvalidTokenError",
		});
	}
}

export class BacklogApiAuthenticationTokenExpiredError extends BacklogApiAuthenticationError {
	constructor(options: {
		response: BacklogHttpResponse;
		error_details: BacklogApiErrorDetailList;
	}) {
		super({
			response: options.response,
			error_details: options.error_details,
			message: "BacklogApiAuthenticationTokenExpiredError",
		});
	}
}
