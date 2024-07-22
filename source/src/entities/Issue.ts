import type { User } from "./User";

export interface Milestone {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly description: string;
	readonly startDate?: string;
	readonly releaseDueDate?: string;
	readonly archived: boolean;
	readonly displayOrder: number;
}

export interface Version {
	readonly id: number;
}

export interface IssueStatus {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly color: string;
	readonly displayOrder: number;
}

export interface IssueType {
	readonly id: 2;
	readonly projectId: number;
	readonly name: string;
	readonly color: string;
	readonly displayOrder: number;
}

export interface Priority {
	readonly id: number;
	readonly name: string;
}
export interface Category {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly displayOrder: number;
}
export interface IssueAttachment {
	readonly id: number;
	readonly name: string;
	readonly size: number;
}

export interface SharedFile {
	readonly id: number;
	readonly projectId: number;
	readonly type: string;
	readonly dir: string;
	readonly name: string;
	readonly size: number;
	readonly createdUser: User;
	readonly created: string;
	readonly updatedUser: User;
	readonly updated: string;
}

export interface Resolution {
	readonly id: number;
	readonly name: string;
}

export interface Star {
	readonly id: number;
	readonly comment?: string;
	readonly url: string;
	readonly title: string;
	readonly presenter: User;
	readonly created: string;
}

export interface Issue {
	readonly id: number;
	readonly projectId: number;
	readonly issueKey: string;
	readonly keyId: number;
	readonly issueType: IssueType;
	readonly summary: string;
	readonly description: string;
	readonly resolution?: Resolution;
	readonly priority: Priority;
	readonly status: IssueStatus;
	readonly assignee?: User;
	readonly category: Category[];
	readonly versions: Version[];
	readonly milestone: Milestone[];
	readonly startDate?: string;
	readonly dueDate?: string;
	readonly estimatedHours?: number;
	readonly actualHours?: number;
	readonly parentIssueId?: number;
	readonly createdUser: User;
	readonly created: string;
	readonly updatedUser: User;
	readonly updated: string;
	readonly customFields: [];
	readonly attachments: IssueAttachment[];
	readonly sharedFiles: SharedFile[];
	readonly stars: Star[];
}
