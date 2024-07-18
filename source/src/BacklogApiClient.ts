import { BacklogRequestResolver as BacklogRequestResolverImpl } from "api/BacklogRequestResolver";
import type { BacklogResponse } from "contracts/BacklogResponse";
import type { User } from "types/User";
import { joinUrlPath } from "utils/BacklogUtil";
import { BacklogRequest as BacklogRequestImpl } from "./api/BacklogRequest";
import type { BacklogApiClient as BacklogApiClientContract } from "./contracts/BacklogApiClient";
import type { BacklogConfig } from "./contracts/BacklogConfig";
import type { BacklogRequest } from "./contracts/BacklogRequest";

export class BacklogApiClient implements BacklogApiClientContract {
	private readonly request: BacklogRequest;
	constructor(
		private readonly config: BacklogConfig,
		req?: BacklogRequest,
	) {
		if (req == null) {
			this.request = new BacklogRequestImpl({
				config: this.config,
				request_resolver: new BacklogRequestResolverImpl(this.config),
			});
		} else {
			this.request = req;
		}
	}

	async getOwnUser(): Promise<BacklogResponse<User>> {
		return this.request.get<User>(this.v2("users/myself"));
	}

	private v2(path: string): string {
		return joinUrlPath("/api/v2/", path);
	}
}
