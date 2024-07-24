import { BacklogAuthRequestResolver } from "../api/BacklogAuthRequestResolver";
import { BacklogHttpResponse } from "../api/BacklogHttpResponse";
import { BacklogRequest } from "../api/BacklogRequest";
import { BacklogHttpFetcher } from "./BacklogHttpFetcher";
import type { BacklogDIContainer } from "./di/BacklogDIContainer";

export function initBacklogService(container: BacklogDIContainer) {
	container.bind(BacklogHttpFetcher.name, BacklogHttpFetcher);
	container.bind(BacklogHttpResponse.name, BacklogHttpResponse);
	container.bind("BacklogRequestResolver", BacklogAuthRequestResolver);
	container.bind(BacklogRequest.name, BacklogRequest, {
		// request_resolver: () => container.resolve("BacklogRequestResolver"),
		fetcher: () => container.resolve("BacklogHttpFetcher"),
	});
}
