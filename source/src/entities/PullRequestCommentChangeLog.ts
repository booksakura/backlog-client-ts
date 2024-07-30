// todo
export type PullRequestCommentChangeLog =
	| PullRequestCommentChangeLogUpdate
	| PullRequestCommentChangeLogNotificationPullRequestCreate;

interface PullRequestCommentChangeLogUpdate {
	readonly field: "notification" | "description" | "assignee";
	readonly newValue: string | null;
	readonly originalValue: string | null;
}

interface PullRequestCommentChangeLogNotificationPullRequestCreate {
	readonly field: "notification";
	readonly newValue: "pullRequestCreate";
	readonly originalValue: null;
}
