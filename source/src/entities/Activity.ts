import type { ActivityTypeId } from "../types/ActivityTypeId";
import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { ActivityProject } from "./ActivityProject";
import type { User } from "./User";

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

// --------------------------------------------------------------------

// TODO
interface ActivityAttachmentFile {
	readonly id: number;
	readonly name: string;
	readonly size: number;
}

// TODO
interface ActivitySharedFile {
	readonly id: number;
	readonly dir: string;
	readonly name: string;
	readonly size: number;
}

// TODO
interface ActivityExternalFileLinks {
	readonly name: string;
	readonly url: string;
}

interface ActivityMilestone {
	readonly id: number;
	readonly name: string;
	readonly start_date?: DateTimeTzString;
	readonly reference_date?: DateTimeTzString;
	readonly description: "";
}

// TODO
interface ActivityGitRepository {
	readonly id: number;
	readonly name: string;
	readonly description: string;
}

// TODO:
interface ActivityTypeIssueUpdatedChange {
	readonly field:
		| "assigner"
		| "attachment"
		| "commit"
		| "component"
		| "description"
		| "limitDate"
		| "milestone"
		| "priority"
		| "resolution"
		| "status"
		| "version";
	readonly field_text: string;
	readonly new_value: string;
	readonly old_value: string;
	readonly type: string;
}

// --------------------------------------------------------------------

interface ActivityBase {
	readonly id?: number;
	readonly project?: ActivityProject;
	readonly type: ActivityTypeId;
	readonly content: unknown;
	readonly notifications?: Array<never>;
	readonly createdUser?: User;
	readonly created?: DateTimeTzString;
}

interface ActivityTypeIssueCreated extends ActivityBase {
	readonly type: 1;
	readonly content: {
		readonly id: number;
		readonly key_id: number;
		readonly summary: string;
		readonly description: string;
	};
}

interface ActivityTypeIssueUpdated extends ActivityBase {
	readonly type: 2;
	readonly content: {
		readonly id: number;
		readonly key_id: number;
		readonly summary: string;
		readonly description: string;
		readonly comment: {
			readonly id: number;
			readonly content: string;
		};
		readonly changes: ActivityTypeIssueUpdatedChange[];
		// TODO:
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
		readonly external_file_links: ActivityExternalFileLinks[];
	};
}

interface ActivityTypeIssueCommented extends ActivityBase {
	readonly type: 3;
	readonly content: {
		readonly id: number;
		readonly key_id: number;
		readonly summary: string;
		readonly description: string;
		readonly comment: {
			readonly id: number;
			readonly content: string;
		};
		readonly changes: ActivityTypeIssueUpdatedChange[];
		// TODO:
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
		readonly external_file_links: ActivityExternalFileLinks[];
	};
}

interface ActivityTypeIssueDeleted extends ActivityBase {
	readonly type: 4;
	readonly content: {
		readonly id: number;
		readonly key_id: number;
	};
}

interface ActivityTypeWikiCreated extends ActivityBase {
	readonly type: 5;
	readonly content: {
		readonly id: number;
		readonly name: string;
		readonly content: string;
		readonly diff: null;
		readonly version: null;
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
	};
}

interface ActivityTypeWikiUpdated extends ActivityBase {
	readonly type: 6;
	readonly content: {
		readonly id: number;
		readonly name: string;
		readonly content: string;
		readonly diff: string;
		readonly version: number;
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
	};
}

interface ActivityTypeWikiDeleted extends ActivityBase {
	readonly type: 7;
	readonly content: {
		readonly id: number;
		readonly name: string;
		readonly content: string;
		readonly diff: null;
		readonly version: null;
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
	};
}

interface ActivityTypeFileAdded extends ActivityBase {
	readonly type: 8;
	readonly content: ActivitySharedFile;
}

interface ActivityTypeFileUpdated extends ActivityBase {
	readonly type: 9;
	readonly content: ActivitySharedFile;
}

interface ActivityTypeFileDeleted extends ActivityBase {
	readonly type: 10;
	readonly content: ActivitySharedFile;
}

interface ActivityTypeSVNCommitted extends ActivityBase {
	readonly type: 11;
	readonly content: {
		readonly rev: number;
		readonly comment: string;
	};
}

interface ActivityTypeGitPushed extends ActivityBase {
	readonly type: 12;
	readonly content: {
		readonly repository: {
			readonly id: number;
			readonly name: string;
			readonly description: null;
		};
		readonly change_type: "create" | "update" | "delete";
		readonly revision_type: "commit";
		readonly ref: string;
		readonly revision_count: number;
		readonly revisions: {
			readonly rev: string;
			readonly comment: string;
		}[];
	};
}

interface ActivityTypeGitRepositoryCreated extends ActivityBase {
	readonly type: 13;
	readonly content: {
		readonly repository: ActivityGitRepository;
	};
}

interface ActivityTypeIssueMultiUpdated extends ActivityBase {
	readonly type: 14;
	readonly content: {
		readonly tx_id: number;
		readonly comment: { readonly content: string };
		readonly link: {
			readonly id: number;
			readonly key_id: number;
			readonly title: string;
			readonly comment: { id: number; content: string };
		}[];
		readonly changes: {
			// TODO
			readonly field:
				| "assigner"
				| "component"
				| "issueType"
				| "limitDate"
				| "milestone"
				| "priority"
				| "resolution"
				| "status"
				| "version";
			readonly new_value: string;
			readonly type: "standard"; // TODO
		}[];
	};
}

interface ActivityTypeProjectUserAdded extends ActivityBase {
	readonly type: 15;
	readonly content: {
		readonly users: User[];
		readonly group_project_activities: unknown[]; // TODO
		readonly comment: string;
	};
}

interface ActivityTypeProjectUserDeleted extends ActivityBase {
	readonly type: 16;
	readonly content: {
		readonly users: User[];
		readonly group_project_activities: unknown[]; // TODO
		readonly comment: string;
	};
}

interface ActivityTypeCommentNotificationAdded extends ActivityBase {
	readonly type: 17;
	readonly content: {
		readonly id: number;
		readonly key_id: number;
		readonly summary: string;
		readonly description: string;
		readonly comment: {
			readonly id: number;
			readonly content: string;
		};
		readonly changes: ActivityTypeIssueUpdatedChange[];
		// TODO:
		readonly attachments: ActivityAttachmentFile[];
		readonly shared_files: ActivitySharedFile[];
		readonly external_file_links: ActivityExternalFileLinks[];
	};
}

interface ActivityTypePullRequestAdded extends ActivityBase {
	readonly type: 18;
	readonly content: {
		readonly id: number;
		readonly number: number;
		readonly summary: string;
		readonly description: string;
		readonly comment?: { id: number; content: string }; // todo
		readonly changes: []; // todo
		readonly issue?: {
			readonly id: number;
			readonly key_id: number;
			readonly issue_key: string;
			readonly summary: string;
			readonly description: string;
		};
		readonly repository: {
			readonly id: number;
			readonly name: string;
			readonly description: string;
		};
	};
}

interface ActivityTypePullRequestUpdated extends ActivityBase {
	readonly type: 19;
	readonly content: {
		readonly id: number;
		readonly number: number;
		readonly summary: string;
		readonly description: string;
		readonly comment: { id: number; content: string };
		// todo
		readonly changes: {
			readonly field: "deleteBranch" | "status" | "assignee" | "description";
			readonly new_value: string;
			readonly old_value: string;
		}[];
		readonly issue?: {
			readonly id: number;
			readonly key_id: number;
			readonly issue_key: string;
			readonly summary: string;
			readonly description: string;
		};
		readonly repository: {
			readonly id: number;
			readonly name: string;
			readonly description: string;
		};
	};
}

interface ActivityTypeCommentAddedonPullRequest extends ActivityBase {
	readonly type: 20;
	readonly content: {
		readonly id: number;
		readonly number: number;
		readonly summary: string;
		readonly description: string;
		readonly comment?: { id: number; content: string }; // todo
		readonly changes: []; // todo
		readonly issue?: {
			readonly id: number;
			readonly key_id: number;
			readonly issue_key: string;
			readonly summary: string;
			readonly description: string;
		};
		readonly repository: {
			readonly id: number;
			readonly name: string;
			readonly description: string;
		};
	};
}

interface ActivityTypePullRequestDeleted extends ActivityBase {
	readonly type: 21;
	readonly content: unknown;
}

interface ActivityTypeMilestoneCreated extends ActivityBase {
	readonly type: 22;
	readonly content: ActivityMilestone;
}

interface ActivityTypeMilestoneUpdated extends ActivityBase {
	readonly type: 23;
	readonly content: {
		readonly id: number;
		readonly name: string;
		readonly changes: {
			readonly field: "description" | "startDate" | "referenceDate"; // todo
			readonly new_value: string;
			readonly old_value: string;
		}[];
	};
}

interface ActivityTypeMilestoneDeleted extends ActivityBase {
	readonly type: 24;
	readonly content: ActivityMilestone;
}

interface ActivityTypeProjectGroupAdded extends ActivityBase {
	readonly type: 25;
	readonly content: {
		parties: { id: number; name: string }[];
	};
}

interface ActivityTypeProjectGroupDeleted extends ActivityBase {
	readonly type: 26;
	readonly content: {
		parties: { id: number; name: string }[];
	};
}
