import { assert, resolveBacklogContainer } from "./BacklogUtil";
export class BacklogHttpFetcher {
    async fetch(url, options) {
        assert(url);
        assert(options);
        const fetch_response = await fetch(url, options);
        const response = resolveBacklogContainer("BacklogHttpResponse", {
            response: fetch_response,
        });
        assert(response);
        return response;
    }
}
//# sourceMappingURL=BacklogHttpFetcher.js.map