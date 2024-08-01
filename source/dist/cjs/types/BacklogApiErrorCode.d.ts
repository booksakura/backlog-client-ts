export declare const BACKLOG_API_ERROR_CODE: {
    readonly InternalError: 1;
    readonly LicenceError: 2;
    readonly LicenceExpiredError: 3;
    readonly AccessDeniedError: 4;
    readonly UnauthorizedOperationError: 5;
    readonly NoResourceError: 6;
    readonly InvalidRequestError: 7;
    readonly SpaceOverCapacityError: 8;
    readonly ResourceOverflowError: 9;
    readonly TooLargeFileError: 10;
    readonly AuthenticationError: 11;
    readonly RequiredMFAError: 12;
    readonly TooManyRequestsError: 13;
};
export type BacklogApiErrorCode = (typeof BACKLOG_API_ERROR_CODE)[keyof typeof BACKLOG_API_ERROR_CODE];
