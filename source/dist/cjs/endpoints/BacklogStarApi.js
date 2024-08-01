"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addStar = addStar;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
const BacklogUtil_1 = require("../utils/BacklogUtil");
/**
 * Add Star スターの追加
 *
 * Adds star.
 */
function addStar(config, params, context) {
    (0, BacklogUtil_1.assert)(params);
    return (0, BacklogApiEndpoint_1.requestApiPostNoContent)({
        config,
        path: "stars",
        params,
        context,
    });
}
//# sourceMappingURL=BacklogStarApi.js.map