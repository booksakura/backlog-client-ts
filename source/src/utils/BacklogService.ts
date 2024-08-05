import { BacklogAuthRequestResolver as BacklogAuthRequestResolverImple } from "../api/BacklogAuthRequestResolver";
import { BacklogDataVerifier as BacklogDataVerifierImple } from "../api/BacklogDataVerifier";
import { BacklogHttpResponse as BacklogHttpResponseImple } from "../api/BacklogHttpResponse";
import { BacklogRequest as BacklogRequestImple } from "../api/BacklogRequest";
import type { BacklogDataVerifier as BacklogDataVerifierContract } from "../contracts/api/BacklogDataVerifier";
import type { BacklogHttpResponse as BacklogHttpResponseContract } from "../contracts/api/BacklogHttpResponse";
import type { BacklogRequest as BacklogRequestContract } from "../contracts/api/BacklogRequest";
import type { BacklogRequestResolver as BacklogRequestResolverContract } from "../contracts/api/BacklogRequestResolver";
import type { BacklogHttpFetcher as BacklogHttpFetcherContract } from "../contracts/utils/BacklogHttpFetcher";
import { BacklogHttpFetcher as BacklogHttpFetcherImple } from "./BacklogHttpFetcher";
import { resolveBacklogContainer } from "./BacklogUtil";
import type {
	BacklogDIContainer,
	BacklogDependenciesType,
} from "./di/BacklogDIContainer";

export type BacklogClassName =
	| "BacklogDataVerifier"
	| "BacklogHttpFetcher"
	| "BacklogHttpResponse"
	| "BacklogRequestResolver"
	| "BacklogRequest";

export type BindSignature = {
	<T extends object>(
		className: "BacklogDataVerifier",
		dependencies?: object,
	): BacklogDataVerifierContract<T>;
	(
		className: "BacklogHttpFetcher",
		dependencies?: object,
	): BacklogHttpFetcherContract;
	(
		className: "BacklogHttpResponse",
		dependencies?: object,
	): BacklogHttpResponseContract;
	(
		className: "BacklogRequestResolver",
		dependencies?: object,
	): BacklogRequestResolverContract;
	(className: "BacklogRequest", dependencies?: object): BacklogRequestContract;
};

export function initBacklogService(container: BacklogDIContainer) {
	bind(container, "BacklogDataVerifier", BacklogDataVerifierImple);
	bind(container, "BacklogHttpFetcher", BacklogHttpFetcherImple);
	bind(container, "BacklogHttpResponse", BacklogHttpResponseImple);
	bind(container, "BacklogRequestResolver", BacklogAuthRequestResolverImple);
	bind(container, "BacklogRequest", BacklogRequestImple, {
		// request_resolver: () => container.resolve("BacklogRequestResolver"),
		fetcher: () => resolveBacklogContainer("BacklogHttpFetcher"),
	});
}

function bind(
	container: BacklogDIContainer,
	className: BacklogClassName,
	classRef: unknown,
	dependencies?: BacklogDependenciesType,
) {
	container.bind(className, classRef, dependencies);
}
