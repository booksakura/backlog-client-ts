import { User } from "./User";

export interface IssueAttachmentFile {
	readonly id: number;
	readonly name: string;
	readonly size: number;
	readonly createdUser: User;
	readonly created: string;
}
