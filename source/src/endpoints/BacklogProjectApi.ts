import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Project, User } from "../entities";
import { requestApiGet } from "./BacklogApiEndpoint";
import type { GetProjectListParams, GetProjectUserListParams } from "./params";

/**
 * Get Project List プロジェクト一覧の取得
 *
 * Returns list of projects.
 */
export function getProjectList(
	config: BacklogConfig,
	params?: GetProjectListParams,
): Promise<BacklogResponse<Project[]>> {
	return requestApiGet({
		config,
		path: "projects",
		params,
	});
}

/**
 * Get Project User List プロジェクトユーザー一覧の取得
 *
 * Returns list of project members.
 */
export function getProjectUserList(
	config: BacklogConfig,
	params: GetProjectUserListParams,
): Promise<BacklogResponse<User[]>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey/users",
		params,
		// exclude: ["projectIdOrKey"],
	});
}
