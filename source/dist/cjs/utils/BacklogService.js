"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initBacklogService = initBacklogService;
const BacklogAuthRequestResolver_1 = require("../api/BacklogAuthRequestResolver");
const BacklogDataValidator_1 = require("../api/BacklogDataValidator");
const BacklogHttpResponse_1 = require("../api/BacklogHttpResponse");
const BacklogRequest_1 = require("../api/BacklogRequest");
const BacklogHttpFetcher_1 = require("./BacklogHttpFetcher");
const BacklogUtil_1 = require("./BacklogUtil");
const BacklogMetadata_1 = require("./metadata/BacklogMetadata");
function initBacklogService(container) {
    bind(container, "BacklogDataValidator", BacklogDataValidator_1.BacklogDataValidator);
    bind(container, "BacklogHttpFetcher", BacklogHttpFetcher_1.BacklogHttpFetcher);
    bind(container, "BacklogHttpResponse", BacklogHttpResponse_1.BacklogHttpResponse);
    bind(container, "BacklogMetadata", BacklogMetadata_1.BacklogMetadata);
    bind(container, "BacklogRequest", BacklogRequest_1.BacklogRequest, {
        // request_resolver: () => container.resolve("BacklogRequestResolver"),
        fetcher: () => (0, BacklogUtil_1.resolveBacklogContainer)("BacklogHttpFetcher"),
    });
    bind(container, "BacklogRequestResolver", BacklogAuthRequestResolver_1.BacklogAuthRequestResolver);
}
function bind(container, className, classRef, dependencies) {
    container.bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogService.js.map