import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequestOption } from "../contracts/api/BacklogRequestOption";

export class BacklogApiErrorDetail {
	public readonly message: string;
	public readonly code: number;
	public readonly moreInfo: string;

	constructor(options: {
		message: string;
		code: number;
		moreInfo: string;
	}) {
		this.message = options.message;
		this.code = options.code;
		this.moreInfo = options.moreInfo;
	}

	toString(): string {
		return `${this.code}:${this.message}:${this.moreInfo}`;
	}
}

export class BacklogApiBaseError extends Error {
	public readonly response: BacklogHttpResponse;
	constructor(
		protected readonly options: {
			readonly response: BacklogHttpResponse;
			readonly message: string;
		},
	) {
		super(options.message);
		this.response = options.response;
	}
}

export type BacklogApiErrorDetailList = [
	BacklogApiErrorDetail,
	...BacklogApiErrorDetail[],
];

export class BacklogApiError extends BacklogApiBaseError {
	protected readonly error_details: BacklogApiErrorDetailList;
	constructor(options: {
		response: BacklogHttpResponse;
		error_details: BacklogApiErrorDetailList;
		message?: string;
	}) {
		super({
			response: options.response,
			message: options.message ?? "BacklogApiError",
		});
		this.error_details = options.error_details;
	}

	getErrors(): BacklogApiErrorDetail[] {
		return this.error_details;
	}
	firstError(): BacklogApiErrorDetail {
		return this.error_details[0];
	}
	toString(): string {
		return this.firstError().toString();
	}
}

export class BacklogApiTooManyRequestsError extends BacklogApiError {
	constructor(options: {
		response: BacklogHttpResponse;
		error_details: BacklogApiErrorDetailList;
	}) {
		super({
			response: options.response,
			error_details: options.error_details,
			message: "BacklogApiTooManyRequestsError",
		});
	}
}

export class BacklogApiUnexpectedError extends BacklogApiBaseError {
	constructor(options: { response: BacklogHttpResponse }) {
		super({
			response: options.response,
			message: "BacklogApiUnexpectedError",
		});
	}
}

export const BACKLOG_API_ERROR_CODE = {
	InternalError: 1,
	LicenceError: 2,
	LicenceExpiredError: 3,
	AccessDeniedError: 4,
	UnauthorizedOperationError: 5,
	NoResourceError: 6,
	InvalidRequestError: 7,
	SpaceOverCapacityError: 8,
	ResourceOverflowError: 9,
	TooLargeFileError: 10,
	AuthenticationError: 11,
	RequiredMFAError: 12,
	TooManyRequestsError: 13,
} as const;

export type BacklogApiErrorCode =
	(typeof BACKLOG_API_ERROR_CODE)[keyof typeof BACKLOG_API_ERROR_CODE];

export class BacklogApiAbortError extends Error {
	public readonly url: string | URL;
	public readonly options: BacklogRequestOption;

	constructor(options: {
		readonly url: string | URL;
		readonly options: BacklogRequestOption;
	}) {
		super("BacklogApiAbortError");
		this.url = options.url;
		this.options = options.options;
	}
}
