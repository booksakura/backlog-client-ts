import { requestApiPostNoContent } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Add Star スターの追加
 *
 * Adds star.
 */
export function addStar(config, params, context) {
    assert(params);
    return requestApiPostNoContent({
        config,
        path: "stars",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogStarApi.js.map