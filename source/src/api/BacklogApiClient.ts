import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiClient as BacklogApiClientContract } from "../contracts/api/BacklogApiClient";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import { getIssueList } from "../endpoints/BacklogIssueApi";
import { getLicence } from "../endpoints/BacklogLicenseApi";
import { getProjectList } from "../endpoints/BacklogProjectApi";
import { getProjectUserList } from "../endpoints/BacklogProjectApi";
import { getSpace } from "../endpoints/BacklogSpaceApi";
import { getOwnUser } from "../endpoints/BacklogUserApi";
import { getUserIcon } from "../endpoints/BacklogUserApi";
import type { GetIssueListParam } from "../endpoints/params/GetIssueListParam";
import type { GetProjectListParams } from "../endpoints/params/GetProjectListParams";
import type { GetProjectUserListParams } from "../endpoints/params/GetProjectUserListParams";
import type { Issue } from "../entities/Issue";
import type { Project } from "../entities/Project";
import type { Space } from "../entities/Space";
import type { User } from "../entities/User";

export class BacklogApiClient implements BacklogApiClientContract {
	private readonly config: BacklogConfig;
	constructor(options: { readonly config: BacklogConfig }) {
		this.config = options.config;
	}

	getSpace(): Promise<BacklogResponse<Space>> {
		return getSpace(this.config);
	}

	getLicence(): Promise<BacklogResponse<Space>> {
		return getLicence(this.config);
	}

	getOwnUser(): Promise<BacklogResponse<User>> {
		return getOwnUser(this.config);
	}

	getProjectUserList(
		params: GetProjectUserListParams,
	): Promise<BacklogResponse<User[]>> {
		return getProjectUserList(this.config, params);
	}

	getUserIcon(params: {
		userId: number;
	}): Promise<BacklogResponse<BacklogHttpResponse>> {
		return getUserIcon(this.config, params);
	}

	getProjectList(
		params?: GetProjectListParams,
	): Promise<BacklogResponse<Project[]>> {
		return getProjectList(this.config, params);
	}

	getIssueList(params?: GetIssueListParam): Promise<BacklogResponse<Issue[]>> {
		return getIssueList(this.config, params);
	}
}
