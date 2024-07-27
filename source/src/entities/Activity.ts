import type {
	ActivityTypeCommentAddedonPullRequest,
	ActivityTypeCommentNotificationAdded,
	ActivityTypeFileAdded,
	ActivityTypeFileDeleted,
	ActivityTypeFileUpdated,
	ActivityTypeGitPushed,
	ActivityTypeGitRepositoryCreated,
	ActivityTypeIssueCommented,
	ActivityTypeIssueCreated,
	ActivityTypeIssueDeleted,
	ActivityTypeIssueMultiUpdated,
	ActivityTypeIssueUpdated,
	ActivityTypeMilestoneCreated,
	ActivityTypeMilestoneDeleted,
	ActivityTypeMilestoneUpdated,
	ActivityTypeProjectGroupAdded,
	ActivityTypeProjectGroupDeleted,
	ActivityTypeProjectUserAdded,
	ActivityTypeProjectUserDeleted,
	ActivityTypePullRequestAdded,
	ActivityTypePullRequestDeleted,
	ActivityTypePullRequestUpdated,
	ActivityTypeSVNCommitted,
	ActivityTypeWikiCreated,
	ActivityTypeWikiDeleted,
	ActivityTypeWikiUpdated,
} from "./activities/ActivityBase";

export type Activity =
	| ActivityTypeIssueCreated
	| ActivityTypeIssueUpdated
	| ActivityTypeIssueCommented
	| ActivityTypeIssueDeleted
	| ActivityTypeWikiCreated
	| ActivityTypeWikiUpdated
	| ActivityTypeWikiDeleted
	| ActivityTypeFileAdded
	| ActivityTypeFileUpdated
	| ActivityTypeFileDeleted
	| ActivityTypeSVNCommitted
	| ActivityTypeGitPushed
	| ActivityTypeGitRepositoryCreated
	| ActivityTypeIssueMultiUpdated
	| ActivityTypeProjectUserAdded
	| ActivityTypeProjectUserDeleted
	| ActivityTypeCommentNotificationAdded
	| ActivityTypePullRequestAdded
	| ActivityTypePullRequestUpdated
	| ActivityTypeCommentAddedonPullRequest
	| ActivityTypePullRequestDeleted
	| ActivityTypeMilestoneCreated
	| ActivityTypeMilestoneUpdated
	| ActivityTypeMilestoneDeleted
	| ActivityTypeProjectGroupAdded
	| ActivityTypeProjectGroupDeleted;

export type SpaceActivity = Omit<Activity, "notifications"> & {
	notifications?: Array<never>;
};
