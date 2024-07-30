export const PULL_REQUEST_STATUS_TYPE = {
	Open: 1,
	Closed: 2,
	Merged: 3,
} as const;

export type PullRequestStatusType =
	(typeof PULL_REQUEST_STATUS_TYPE)[keyof typeof PULL_REQUEST_STATUS_TYPE];
