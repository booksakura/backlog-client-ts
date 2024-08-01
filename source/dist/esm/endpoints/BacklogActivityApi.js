import { requestApiGet } from "../api/BacklogApiEndpoint";
import { assert } from "../utils/BacklogUtil";
/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
export function getActivity(config, params, context) {
    assert(params);
    return requestApiGet({
        config,
        path: "activities/:activityId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogActivityApi.js.map