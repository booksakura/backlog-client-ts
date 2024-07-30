import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { PullRequestCommentChangeLog } from "./PullRequestCommentChangeLog";
import type { PullRequestCommentNotification } from "./PullRequestCommentNotification";
import type { Star } from "./Star";
import type { User } from "./User";

export interface PullRequestComment {
	id: number;
	oldBlobId: string | null;
	newBlobId: string | null;
	filePath: string | null;
	position: number | null;
	content: string;
	changeLog: PullRequestCommentChangeLog[];
	createdUser: User;
	created: DateTimeTzString;
	updated: DateTimeTzString;
	stars: Star[];
	notifications: PullRequestCommentNotification[];
}
