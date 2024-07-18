export class BacklogApiErrorDetail {
	constructor(
		public readonly message: string,
		public readonly code: number,
		public readonly moreInfo: string,
	) {}

	toString(): string {
		return `${this.code}:${this.message}:${this.moreInfo}`;
	}
}

export class BacklogApiBaseError extends Error {
	constructor(
		message: string,
		protected readonly response: Response,
	) {
		super(message);
	}
}

export class BacklogApiError extends BacklogApiBaseError {
	constructor(
		message: string,
		protected readonly response: Response,
		private error_details: BacklogApiErrorDetail[],
	) {
		super(message, response);
	}
	getErrors(): BacklogApiErrorDetail[] {
		return this.error_details;
	}

	firstError(): BacklogApiErrorDetail {
		return this.error_details.at(0) as BacklogApiErrorDetail;
	}
	toString(): string {
		return this.firstError().toString();
	}
}

export class BacklogApiAuthenticationError extends BacklogApiError {}

export class BacklogApiTooManyRequestsError extends BacklogApiError {}

export class UnexpectedError extends BacklogApiBaseError {}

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
