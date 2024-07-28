import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Issue } from "../entities/Issue";
import type { Priority } from "../entities/Priority";
import type { Resolution } from "../entities/Resolution";
import { requestApiGet, requestApiPost } from "./BacklogApiEndpoint";
import type { AddIssueParams } from "./params/AddIssueParams";
import type { GetIssueListParams } from "./params/GetIssueListParams";

/**
 * Get Priority List 優先度一覧の取得
 *
 * Returns list of priorities.
 */
export function getPriorityList(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Priority[]>> {
	return requestApiGet({
		config,
		path: "priorities",
		context,
	});
}

/**
 * Get Resolution List 完了理由一覧の取得
 *
 * Returns list of resolutions.
 */
export function getResolutionList(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Resolution[]>> {
	return requestApiGet({
		config,
		path: "resolutions",
		context,
	});
}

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
