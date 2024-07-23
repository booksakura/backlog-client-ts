import type { BacklogConfig } from "../../contracts/BacklogConfig";
import type { BacklogRequest } from "../../contracts/api/BacklogRequest";
import type { BacklogResponse } from "../../contracts/api/BacklogResponse";
import type { User } from "../../entities/User";
import type { GetProjectUserListParams } from "../../types/params/GetProjectUserListParams";
import { resolve } from "../../utils/BacklogInstantiation";

import type { BacklogHttpResponse } from "src/contracts/api/BacklogHttpResponse";
import type { Issue } from "src/entities/Issue";
import type { GetIssueListParam } from "src/types/params/GetIssueListParam";
import type { Project } from "../../entities/Project";
import type { Space } from "../../entities/Space";
import type { GetProjectListParams } from "../../types/params/GetProjectListParams";
import { createURLSearchParams, joinUrlPath } from "../../utils/BacklogUtil";

function v2path(path: string): string {
	return joinUrlPath("/api/v2/", path);
}

export function replaceUrlPath<T extends object>(
	options: {
		path: string;
		params?: T;
	},
	exclude: string[],
): string {
	const path = options.path;
	const params = options.params;
	return path.replace(/:[a-z0-9_]+/gi, (matched) => {
		const key = matched.slice(1) as keyof T; // Remove the ':' prefix
		if (params) {
			if (key in params) {
				const val = (params[key] || "").toString();
				if (val !== "") {
					exclude.push(String(key));
					return encodeURIComponent(val);
				}
			}
		}
		throw new Error(`Param ${String(key)} not found: ${path}`);
	});
}

function createApiPath<T extends object>(
	options: {
		path: string;
		params?: T;
	},
	exclude: string[],
) {
	const path = options.params ? replaceUrlPath(options, exclude) : options.path;
	const api_path = v2path(path);
	return api_path;
}

function createApiParam<T extends object>(
	options: {
		path: string;
		params?: T;
	},
	exclude: string[],
) {
	const param = options.params
		? createURLSearchParams(options.params, exclude)
		: undefined;
	return param;
}

function requestApiGet<T extends object, U extends object>(options: {
	config: BacklogConfig;
	path: string;
	params?: T;
}): Promise<BacklogResponse<U>> {
	const request = resolve<BacklogRequest>("BacklogRequest", {
		config: options.config,
	});
	const exclude: string[] = [];
	const api_path = createApiPath(options, exclude);
	const param = createApiParam(options, exclude);
	return request.get<U>(api_path, param);
}

function requestApiGetFile<T extends object>(options: {
	config: BacklogConfig;
	path: string;
	params?: T;
}): Promise<BacklogResponse<BacklogHttpResponse>> {
	const request = resolve<BacklogRequest>("BacklogRequest", {
		config: options.config,
	});
	return request.getFile(createApiPath(options, []));
}

/**
 * Get Space スペース情報の取得
 *
 * Returns information about your space.
 * @param config
 * @returns
 */
export function getSpace(
	config: BacklogConfig,
): Promise<BacklogResponse<Space>> {
	return requestApiGet({
		config,
		path: "space",
	});
}

/**
 * Get Own User 認証ユーザー情報の取得
 *
 * Returns own information about user.
 * @param config
 * @returns
 */
export function getOwnUser(
	config: BacklogConfig,
): Promise<BacklogResponse<User>> {
	return requestApiGet({
		config,
		path: "users/myself",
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
): Promise<BacklogResponse<Project[]>> {
	return requestApiGet({
		config,
		path: "projects",
		params,
	});
}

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

/**
 * Get User Icon ユーザーアイコンの取得
 *
 * Downloads user icon.
 */
export function getUserIcon(
	config: BacklogConfig,
	params: {
		userId: number;
	},
): Promise<BacklogResponse<BacklogHttpResponse>> {
	return requestApiGetFile({
		config,
		path: "users/:userId/icon",
		params,
		// exclude: ["userId"],
	});
}
