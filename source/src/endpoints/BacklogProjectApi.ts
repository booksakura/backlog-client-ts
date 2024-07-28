import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Project } from "../entities/Project";
import type { ProjectStatus } from "../entities/ProjectStatus";
import type { User } from "../entities/User";
import { requestApiGet } from "./BacklogApiEndpoint";
import type { GetProjectListParams } from "./params/GetProjectListParams";
import type { GetProjectUserListParams } from "./params/GetProjectUserListParams";
import type { GetStatusListOfProjectParams } from "./params/GetStatusListOfProjectParams";

/**
 * Get Status List of Project プロジェクトの状態一覧の取得
 *
 * Returns list of status in the project.
 */
export function getStatusListOfProject(
	config: BacklogConfig,
	params?: GetStatusListOfProjectParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<ProjectStatus[]>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey/statuses",
		params,
		context,
	});
}

/**
 * Get Project List プロジェクト一覧の取得
 *
 * Returns list of projects.
 */
export function getProjectList(
	config: BacklogConfig,
	params?: GetProjectListParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Project[]>> {
	return requestApiGet({
		config,
		path: "projects",
		params,
		context,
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
	context?: BacklogApiContext,
): Promise<BacklogResponse<User[]>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey/users",
		params,
		context,
	});
}
