import type { Issue } from "src/entities/Issue";
import type { Project } from "src/entities/Project";
import type { GetIssueListParam } from "src/types/params/GetIssueListParam";
import type { GetProjectListParams } from "src/types/params/GetProjectListParams";
import type { BacklogApiClient as BacklogApiClientContract } from "../contracts/BacklogApiClient";
import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequest } from "../contracts/api/BacklogRequest";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Space } from "../entities/Space";
import type { User } from "../entities/User";
import type { GetProjectUserListParams } from "../types/params/GetProjectUserListParams";
import { resolve } from "../utils/BacklogInstantiation";
import { createURLSearchParams, joinUrlPath } from "../utils/BacklogUtil";
import {
	getIssueList,
	getOwnUser,
	getProjectList,
	getProjectUserList,
	getSpace,
	getUserIcon,
} from "./endpoints/BacklogApiEndpoint";

export class BacklogApiClient implements BacklogApiClientContract {
	private readonly config: BacklogConfig;
	private readonly request: BacklogRequest;
	constructor(options: { readonly config: BacklogConfig }) {
		this.config = options.config;
		this.request = resolve<BacklogRequest>("BacklogRequest", {
			config: options.config,
		});
	}

	getSpace(): Promise<BacklogResponse<Space>> {
		return getSpace(this.config);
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
