// todo

export type PullRequestStatus =
	| PullRequestStatusOpen
	| PullRequestStatusClosed
	| PullRequestStatusMerged;

interface PullRequestStatusOpen {
	id: 1;
	name: "Open";
}

interface PullRequestStatusClosed {
	id: 2;
	name: "Closed";
}

interface PullRequestStatusMerged {
	id: 3;
	name: "Merged";
}
