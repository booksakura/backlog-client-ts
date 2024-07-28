import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { IssueStatus } from "../entities/IssueStatus";
import type { Project } from "../entities/Project";
import type { ProjectActivity } from "../entities/ProjectActivity";
import type { ProjectStatus } from "../entities/ProjectStatus";
import type { User } from "../entities/User";
import {
	requestApiDelete,
	requestApiGet,
	requestApiGetFile,
	requestApiPatch,
	requestApiPost,
} from "./BacklogApiEndpoint";
import type { AddProjectAdministratorParams } from "./params/AddProjectAdministratorParams";
import type { AddProjectParams } from "./params/AddProjectParams";
import type { AddProjectUserParams } from "./params/AddProjectUserParams";
import type { AddStatusParams } from "./params/AddStatusParams";
import type { DeleteProjectAdministratorParams } from "./params/DeleteProjectAdministratorParams";
import type { DeleteProjectParams } from "./params/DeleteProjectParams";
import type { DeleteProjectUserParams } from "./params/DeleteProjectUserParams";
import type { DeleteStatusParams } from "./params/DeleteStatusParams";
import type { GetListOfProjectAdministratorsParams } from "./params/GetListOfProjectAdministratorsParams";
import type { GetProjectIconParams } from "./params/GetProjectIconParams";
import type { GetProjectListParams } from "./params/GetProjectListParams";
import type { GetProjectParams } from "./params/GetProjectParams";
import type { GetProjectRecentUpdatesParams } from "./params/GetProjectRecentUpdatesParams";
import type { GetProjectUserListParams } from "./params/GetProjectUserListParams";
import type { GetStatusListOfProjectParams } from "./params/GetStatusListOfProjectParams";
import type { UpdateOrderOfStatusParams } from "./params/UpdateOrderOfStatusParams";
import type { UpdateProjectParams } from "./params/UpdateProjectParams";
import type { UpdateStatusParams } from "./params/UpdateStatusParams";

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
 * Add Project プロジェクトの追加
 *
 * Adds new project.
 */
export function addProject(
	config: BacklogConfig,
	params: AddProjectParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Project>> {
	return requestApiPost({
		config,
		path: "projects",
		params,
		context,
	});
}

/**
 * Get Project プロジェクト情報の取得
 *
 * Returns information about project.
 */
export function getProject(
	config: BacklogConfig,
	params: GetProjectParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Project>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey",
		params,
		context,
	});
}

/**
 * Update Project プロジェクト情報の更新
 *
 * Updates information about project.
 */
export function updateProject(
	config: BacklogConfig,
	params: UpdateProjectParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Project>> {
	return requestApiPatch({
		config,
		path: "projects/:projectIdOrKey",
		params,
		context,
	});
}

/**
 * Delete Project プロジェクトの削除
 *
 * Deletes project.
 */
export function deleteProject(
	config: BacklogConfig,
	params: DeleteProjectParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Project>> {
	return requestApiDelete({
		config,
		path: "projects/:projectIdOrKey",
		params,
		context,
	});
}

/**
 * Get Project Icon プロジェクトアイコンの取得
 *
 * Downloads project icon.
 */
export function getProjectIcon(
	config: BacklogConfig,
	params: GetProjectIconParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<BacklogHttpResponse>> {
	return requestApiGetFile({
		config,
		path: "projects/:projectIdOrKey/image",
		params,
		context,
	});
}

/**
 * Get Project Recent Updates プロジェクトの最近の活動の取得
 *
 * Returns recent update in the project.
 */
export function getProjectRecentUpdates(
	config: BacklogConfig,
	params: GetProjectRecentUpdatesParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<ProjectActivity[]>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey/activities",
		params,
		context,
	});
}

/**
 * Add Project User プロジェクトユーザーの追加
 *
 * Adds user to list of project members.
 */
export function addProjectUser(
	config: BacklogConfig,
	params: AddProjectUserParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User>> {
	return requestApiPost({
		config,
		path: "projects/:projectIdOrKey/users",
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

/**
 * Delete Project User プロジェクトユーザーの削除
 *
 * Removes user from list project members.
 */
export function deleteProjectUser(
	config: BacklogConfig,
	params: DeleteProjectUserParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User>> {
	return requestApiDelete({
		config,
		path: "projects/:projectIdOrKey/users",
		params,
		context,
	});
}

/**
 * Add Project Administrator プロジェクト管理者の追加
 *
 * Adds “Project Administrator” role to user
 */
export function addProjectAdministrator(
	config: BacklogConfig,
	params: AddProjectAdministratorParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User>> {
	return requestApiPost({
		config,
		path: "projects/:projectIdOrKey/administrators",
		params,
		context,
	});
}

/**
 * Get List of Project Administrators プロジェクト管理者一覧の取得
 *
 * Returns list of users who has Project Administrator role
 */
export function getListOfProjectAdministrators(
	config: BacklogConfig,
	params: GetListOfProjectAdministratorsParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User[]>> {
	return requestApiGet({
		config,
		path: "projects/:projectIdOrKey/administrators",
		params,
		context,
	});
}

/**
 * Delete Project Administrator プロジェクト管理者の削除
 *
 * Removes Project Administrator role from user
 */
export function deleteProjectAdministrator(
	config: BacklogConfig,
	params: DeleteProjectAdministratorParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User>> {
	return requestApiDelete({
		config,
		path: "projects/:projectIdOrKey/administrators",
		params,
		context,
	});
}

/**
 * Add Status 状態の追加
 *
 * Adds new Status to the project. You can create up to 8 custom statuses within a Project aside from the 4 default.
 */
export function addStatus(
	config: BacklogConfig,
	params: AddStatusParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<IssueStatus>> {
	// TODO: unconfirmed
	return requestApiPost({
		config,
		path: "projects/:projectIdOrKey/statuses",
		params,
		context,
	});
}

/**
 * Update Status 状態情報の更新
 *
 * Updates information about Status.
 */
export function updateStatus(
	config: BacklogConfig,
	params: UpdateStatusParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<IssueStatus>> {
	// TODO: unconfirmed
	return requestApiPatch({
		config,
		path: "projects/:projectIdOrKey/statuses/:id",
		params,
		context,
	});
}

/**
 * Delete Status 状態の削除
 *
 * Deletes Status.
 */
export function deleteStatus(
	config: BacklogConfig,
	params: DeleteStatusParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<IssueStatus>> {
	// TODO: unconfirmed
	return requestApiDelete({
		config,
		path: "projects/:projectIdOrKey/statuses/:id",
		params,
		context,
	});
}

/**
 * Update Order of Status 状態の並び替え
 *
 * Updates order about Status.
 */
export function updateOrderOfStatus(
	config: BacklogConfig,
	params: UpdateOrderOfStatusParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<IssueStatus[]>> {
	// TODO: unconfirmed
	return requestApiPatch({
		config,
		path: "projects/:projectIdOrKey/statuses/updateDisplayOrder",
		params,
		context,
	});
}
