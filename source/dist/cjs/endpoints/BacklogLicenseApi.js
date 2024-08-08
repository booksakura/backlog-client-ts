"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLicence = getLicence;
const BacklogApiEndpoint_1 = require("../api/BacklogApiEndpoint");
/**
 * Get Licence ライセンス情報の取得
 *
 * Returns licence.
 */
function getLicence(config, context) {
    return (0, BacklogApiEndpoint_1.requestApiGet)({
        config,
        path: "space/licence",
        params: undefined,
        context,
    });
}
//# sourceMappingURL=BacklogLicenseApi.js.map