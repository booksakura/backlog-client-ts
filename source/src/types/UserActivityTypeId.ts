export const USER_ACTIVITY_TYPE_ID = {
	IssueCreated: 1,
	IssueUpdated: 2,
	IssueCommented: 3,
	IssueDeleted: 4,
	WikiCreated: 5,
	WikiUpdated: 6,
	WikiDeleted: 7,
	FileAdded: 8,
	FileUpdated: 9,
	FileDeleted: 10,
	SVNCommitted: 11,
	GitPushed: 12,
	GitRepositoryCreated: 13,
	IssueMultiUpdated: 14,
	ProjectUserAdded: 15,
	ProjectUserDeleted: 16,
	CommentNotificationAdded: 17,
} as const;

export type UserActivityTypeId =
	(typeof USER_ACTIVITY_TYPE_ID)[keyof typeof USER_ACTIVITY_TYPE_ID];
