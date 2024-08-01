"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initBacklogService = initBacklogService;
const BacklogAuthRequestResolver_1 = require("../api/BacklogAuthRequestResolver");
const BacklogHttpResponse_1 = require("../api/BacklogHttpResponse");
const BacklogRequest_1 = require("../api/BacklogRequest");
const BacklogHttpFetcher_1 = require("./BacklogHttpFetcher");
const BacklogUtil_1 = require("./BacklogUtil");
function initBacklogService(container) {
    bind(container, "BacklogHttpFetcher", BacklogHttpFetcher_1.BacklogHttpFetcher);
    bind(container, "BacklogHttpResponse", BacklogHttpResponse_1.BacklogHttpResponse);
    bind(container, "BacklogRequestResolver", BacklogAuthRequestResolver_1.BacklogAuthRequestResolver);
    bind(container, "BacklogRequest", BacklogRequest_1.BacklogRequest, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => (0, BacklogUtil_1.resolveBacklogContainer)("BacklogHttpFetcher"),
    });
}
function bind(container, className, classRef, dependencies) {
    container.bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogService.js.map