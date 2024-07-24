import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Issue } from "../entities";
import { requestApiGet } from "./BacklogApiEndpoint";
import type { GetIssueListParam } from "./params";

/**
 * Get Issue List 課題一覧の取得
 *
 * Returns list of issues.
 */
export function getIssueList(
	config: BacklogConfig,
	params?: GetIssueListParam,
): Promise<BacklogResponse<Issue[]>> {
	return requestApiGet({
		config,
		path: "issues",
		params,
	});
}
