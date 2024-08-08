import { requestApiGet } from "../api/BacklogApiEndpoint";
/**
 * Get Licence ライセンス情報の取得
 *
 * Returns licence.
 */
export function getLicence(config, context) {
    return requestApiGet({
        config,
        path: "space/licence",
        params: undefined,
        context,
    });
}
//# sourceMappingURL=BacklogLicenseApi.js.map