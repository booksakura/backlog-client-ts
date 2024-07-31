import type {
	PullRequestCommentChangeLogNotificationPullRequestCreate,
	PullRequestCommentChangeLogUpdate,
} from "./changelogs/PullRequestCommentChangeLogs";

// todo
export type PullRequestCommentChangeLog =
	| PullRequestCommentChangeLogUpdate
	| PullRequestCommentChangeLogNotificationPullRequestCreate;
