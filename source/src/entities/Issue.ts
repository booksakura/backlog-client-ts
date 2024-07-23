import { ExternalFileLinkServiceType } from "src/src/types/ExternalFileLinkServiceType";
import type { Category } from "./Category";
import type { IssueAttachmentFile } from "./IssueAttachmentFile";
import type { IssueStatus } from "./IssueStatus";
import type { IssueType } from "./IssueType";
import type { Priority } from "./Priority";
import type { Resolution } from "./Resolution";
import type { SharedFile } from "./SharedFile";
import type { Star } from "./Star";
import type { User } from "./User";
import type { Version } from "./Version";


export interface ExternalFileLink {
	readonly id: number;
	readonly serviceType: ExternalFileLinkServiceType;
	readonly name: string;
	readonly url: string;
	readonly createdUser: User;
	readonly created: string;
	readonly updatedUser: User;
	readonly updated: string;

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
	readonly milestone: Version[];
	readonly startDate?: string;
	readonly dueDate?: string;
	readonly estimatedHours?: number;
	readonly actualHours?: number;
	readonly parentIssueId?: number;
	readonly createdUser: User;
	readonly created: string;
	readonly updatedUser: User;
	readonly updated: string;
	readonly customFields: []; // TODO: 
	readonly attachments: IssueAttachmentFile[];
	readonly sharedFiles: SharedFile[];
	readonly externalFileLinks: ExternalFileLink[];
	readonly stars: Star[];
}
