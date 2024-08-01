import { BacklogAuthRequestResolver as BacklogAuthRequestResolverImple } from "../api/BacklogAuthRequestResolver";
import { BacklogHttpResponse as BacklogHttpResponseImple } from "../api/BacklogHttpResponse";
import { BacklogRequest as BacklogRequestImple } from "../api/BacklogRequest";
import { BacklogHttpFetcher as BacklogHttpFetcherImple } from "./BacklogHttpFetcher";
import { resolveBacklogContainer } from "./BacklogUtil";
export function initBacklogService(container) {
    bind(container, "BacklogHttpFetcher", BacklogHttpFetcherImple);
    bind(container, "BacklogHttpResponse", BacklogHttpResponseImple);
    bind(container, "BacklogRequestResolver", BacklogAuthRequestResolverImple);
    bind(container, "BacklogRequest", BacklogRequestImple, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => resolveBacklogContainer("BacklogHttpFetcher"),
    });
}
function bind(container, className, classRef, dependencies) {
    container.bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogService.js.map