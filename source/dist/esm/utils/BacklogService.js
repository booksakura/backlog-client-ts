import { BacklogAuthRequestResolver as BacklogAuthRequestResolverImple } from "../api/BacklogAuthRequestResolver";
import { BacklogDataValidator as BacklogDataValidatorImple } from "../api/BacklogDataValidator";
import { BacklogHttpResponse as BacklogHttpResponseImple } from "../api/BacklogHttpResponse";
import { BacklogRequest as BacklogRequestImple } from "../api/BacklogRequest";
import { BacklogHttpFetcher as BacklogHttpFetcherImple } from "./BacklogHttpFetcher";
import { resolveBacklogContainer } from "./BacklogUtil";
import { BacklogMetadata as BacklogMetadataImple } from "./metadata/BacklogMetadata";
export function initBacklogService(container) {
    bind(container, "BacklogDataValidator", BacklogDataValidatorImple);
    bind(container, "BacklogHttpFetcher", BacklogHttpFetcherImple);
    bind(container, "BacklogHttpResponse", BacklogHttpResponseImple);
    bind(container, "BacklogMetadata", BacklogMetadataImple);
    bind(container, "BacklogRequest", BacklogRequestImple, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => resolveBacklogContainer("BacklogHttpFetcher"),
    });
    bind(container, "BacklogRequestResolver", BacklogAuthRequestResolverImple);
}
function bind(container, className, classRef, dependencies) {
    container.bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogService.js.map