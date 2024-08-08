import { requestApiGet } from "../api/BacklogApiEndpoint";
/**
 * Get Rate Limit レート制限情報の取得
 *
 * Return information about the rate limit currently applied to you.
 */
export function getRateLimit(config, context) {
    return requestApiGet({
        config,
        path: "rateLimit",
        params: undefined,
        context,
    });
}
//# sourceMappingURL=BacklogRateLimitApi.js.map