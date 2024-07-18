import type { BacklogConfig } from "contracts/BacklogConfig";
import type { RequestOption } from "contracts/BacklogRequest";
import type {
	BacklogRequestResolver as BacklogRequestResolverContract,
	RequestData,
} from "contracts/BacklogRequestResolver";
import { joinUrlPath } from "utils/BacklogUtil";

export class BacklogRequestResolver implements BacklogRequestResolverContract {
	constructor(private config: BacklogConfig) {}

	resolve(
		path: string,
		options: RequestOption,
		query?: URLSearchParams,
	): RequestData {
		const q = query || new URLSearchParams();

		q.append("apiKey", this.config.getApiKey());

		return {
			url: this.createUrl(path, q),
			options: options,
		};
	}

	private createUrl(path: string, query?: URLSearchParams): URL {
		const url = new URL(this.config.getBaseUrl().toString());

		url.pathname = joinUrlPath(url.pathname, path);

		if (query) {
			query.forEach((value, key) => {
				url.searchParams.append(key, value);
			});
		}

		return url;
	}
}
