import type {
	IssueCommentChangeLogAttachment,
	IssueCommentChangeLogCommit,
	IssueCommentChangeLogDate,
	IssueCommentChangeLogNotification,
	IssueCommentChangeLogString,
} from "./changelogs/IssueCommentChangeLogs";

export type IssueCommentChangeLog =
	| IssueCommentChangeLogString
	| IssueCommentChangeLogDate
	| IssueCommentChangeLogAttachment
	| IssueCommentChangeLogNotification
	| IssueCommentChangeLogCommit;
