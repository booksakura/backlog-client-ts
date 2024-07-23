import { BacklogHttpResponse } from "./api/BacklogHttpResponse";
import { BacklogRequest } from "./api/BacklogRequest";
import { BacklogRequestResolver } from "./api/BacklogRequestResolver";
import { BacklogHttpFetcher } from "./utils/BacklogHttpFetcher";
import type { BacklogDIContainer } from "./utils/di/BacklogDIContainer";

export function initBacklogService(container: BacklogDIContainer) {
	container.bind(BacklogHttpFetcher.name, BacklogHttpFetcher);
	container.bind(BacklogHttpResponse.name, BacklogHttpResponse);
	container.bind(BacklogRequestResolver.name, BacklogRequestResolver);
	container.bind(BacklogRequest.name, BacklogRequest, {
		// request_resolver: () => container.resolve("BacklogRequestResolver"),
		fetcher: () => container.resolve("BacklogHttpFetcher"),
	});
}
