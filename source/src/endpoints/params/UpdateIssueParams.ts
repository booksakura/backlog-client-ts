import type { DateString } from "../../types/DateString";
import type { AddIssueParams } from "./AddIssueParams";

export type UpdateIssueParams = Omit<Partial<AddIssueParams>, "projectId"> & {
	/** Issue ID or Issue Key 課題のID または 課題キー */
	issueIdOrKey: string | number;
	/** Comment ID コメント */
	comment?: string;
};
