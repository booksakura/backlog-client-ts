import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { IssueAttachmentFile } from "./IssueAttachmentFile";
import type { SharedFile } from "./SharedFile";
import type { Star } from "./Star";
import type { Tag } from "./Tag";
import type { User } from "./User";

export interface Wiki {
	readonly id: number;
	readonly projectId: number;
	readonly name: string;
	readonly content: string;
	readonly tags: Tag[];
	readonly attachments: IssueAttachmentFile[];
	readonly sharedFiles: SharedFile[];
	readonly stars: Star[];
	readonly createdUser: User;
	readonly created: DateTimeTzString;
	readonly updatedUser: User;
	readonly updated: DateTimeTzString;
}
