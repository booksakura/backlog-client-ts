"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogHttpFetcher = void 0;
const BacklogUtil_1 = require("./BacklogUtil");
class BacklogHttpFetcher {
    async fetch(url, options) {
        (0, BacklogUtil_1.assert)(url);
        (0, BacklogUtil_1.assert)(options);
        const fetch_response = await fetch(url, options);
        const response = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogHttpResponse", {
            response: fetch_response,
        });
        (0, BacklogUtil_1.assert)(response);
        return response;
    }
}
exports.BacklogHttpFetcher = BacklogHttpFetcher;
//# sourceMappingURL=BacklogHttpFetcher.js.map