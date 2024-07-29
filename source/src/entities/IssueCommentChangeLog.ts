import type { DateString } from "../types/DateString";

export type IssueCommentChangeLog =
	| IssueCommentChangeLogString
	| IssueCommentChangeLogDate
	| IssueCommentChangeLogAttachment
	| IssueCommentChangeLogNotification
	| IssueCommentChangeLogCommit;

interface IssueCommentChangeLogString {
	field:
		| "description"
		| "component"
		| "version"
		| "milestone"
		| "priority"
		| "resolution"
		| "status"
		| "assigner"
		| "issueType";
	newValue: string | null;
	originalValue: string | null;
	attachmentInfo: null;
	attributeInfo: null;
	notificationInfo: null;
}

interface IssueCommentChangeLogDate {
	field: "limitDate";
	newValue: DateString | null;
	originalValue: DateString | null;
	attachmentInfo: null;
	attributeInfo: null;
	notificationInfo: null;
}

interface IssueCommentChangeLogAttachment {
	field: "attachment";
	newValue: string | null;
	originalValue: string | null;
	attachmentInfo: {
		id: number;
		name: string;
	};
	attributeInfo: null;
	notificationInfo: null;
}

interface IssueCommentChangeLogNotification {
	field: "notification";
	newValue: null;
	originalValue: null;
	attachmentInfo: null;
	attributeInfo: null;
	notificationInfo: {
		type: "issue.create";
	};
}

interface IssueCommentChangeLogCommit {
	field: "commit";
	newValue: string;
	originalValue: null;
	attachmentInfo: null;
	attributeInfo: null;
	notificationInfo: null;
}
