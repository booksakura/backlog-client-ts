"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActivity = getActivity;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
function getActivity(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "activities/:activityId",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogActivityApi.js.map