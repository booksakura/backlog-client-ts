import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Issue } from "../entities/Issue";
import { requestApiGet, requestApiPost } from "./BacklogApiEndpoint";
import type { AddIssueParams } from "./params/AddIssueParams";
import type { GetIssueListParams } from "./params/GetIssueListParams";

/**
 * Get Issue List 課題一覧の取得
 *
 * Returns list of issues.
 */
export function getIssueList(
	config: BacklogConfig,
	params?: GetIssueListParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Issue[]>> {
	return requestApiGet({
		config,
		path: "issues",
		params,
		context,
	});
}

/**
 * Get Issue List 課題情報の取得
 *
 * Returns information about issue.
 */
export function getIssue(
	config: BacklogConfig,
	params: {
		issueIdOrKey: string | number;
	},
	context?: BacklogApiContext,
): Promise<BacklogResponse<Issue>> {
	return requestApiGet({
		config,
		path: "issues/:issueIdOrKey",
		params,
		context,
	});
}

/**
 * Add Issue 課題の追加
 *
 * Adds new issue.
 */
export function addIssue(
	config: BacklogConfig,
	params?: AddIssueParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Issue>> {
	return requestApiPost({
		config,
		path: "issues",
		params,
		context,
	});
}
