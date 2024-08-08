"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRateLimit = getRateLimit;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
/**
 * Get Rate Limit レート制限情報の取得
 *
 * Return information about the rate limit currently applied to you.
 */
function getRateLimit(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "rateLimit",
        params: undefined,
        context,
    });
}
//# sourceMappingURL=BacklogRateLimitApi.js.map