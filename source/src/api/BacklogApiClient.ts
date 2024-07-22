import type { Issue } from "src/entities/Issue";
import type { Project } from "src/entities/Project";
import type { BacklogApiClient as BacklogApiClientContract } from "../contracts/BacklogApiClient";
import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequest } from "../contracts/api/BacklogRequest";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Space } from "../entities/Space";
import type { User } from "../entities/User";
import type { GetProjectUserListParams } from "../types/params/GetProjectUserListParams";
import { resolve } from "../utils/BacklogInstantiation";
import {
	createURLSearchParams,
	joinUrlPath,
	replaceUrlPath,
} from "../utils/BacklogUtil";

export class BacklogApiClient implements BacklogApiClientContract {
	private readonly request: BacklogRequest;
	constructor(
		private readonly config: BacklogConfig,
		req?: BacklogRequest,
	) {
		if (req == null) {
			this.request = resolve<BacklogRequest>("BacklogRequest", {
				config: this.config,
			});
		} else {
			this.request = req;
		}
	}

	async getSpace(): Promise<BacklogResponse<Space>> {
		return this.get("space");
	}

	async getProjectList(): Promise<BacklogResponse<Project>> {
		return this.get("projects");
	}

	async getIssueList(): Promise<BacklogResponse<Issue>> {
		return this.get("issues");
	}

	async getOwnUser(): Promise<BacklogResponse<User>> {
		return this.get("users/myself");
	}

	async getProjectUserList(
		params: GetProjectUserListParams,
	): Promise<BacklogResponse<User[]>> {
		return this.get(replaceUrlPath("projects/:projectIdOrKey/users", params), {
			param: params,
			exclude: ["projectIdOrKey"],
		});
	}

	async getUserIcon(params: {
		userId: number;
	}): Promise<BacklogResponse<BacklogHttpResponse>> {
		return this.request.getFile(
			this.v2(replaceUrlPath("users/:userId/icon", params)),
		);
	}

	private get<T extends object, U extends object>(
		path: string,
		params?: {
			param: T;
			exclude?: string[];
		},
	): Promise<BacklogResponse<U>> {
		const param = params
			? createURLSearchParams(params.param, params.exclude)
			: undefined;
		return this.request.get<U>(this.v2(path), param);
	}

	private v2(path: string): string {
		return joinUrlPath("/api/v2/", path);
	}
}
