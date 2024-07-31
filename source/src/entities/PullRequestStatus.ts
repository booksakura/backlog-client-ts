// todo

import type {
	PullRequestStatusClosed,
	PullRequestStatusMerged,
	PullRequestStatusOpen,
} from "./PullRequestStatusBase";

export type PullRequestStatus =
	| PullRequestStatusOpen
	| PullRequestStatusClosed
	| PullRequestStatusMerged;
