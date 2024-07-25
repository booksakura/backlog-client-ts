import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Space } from "../entities/Space";
import { requestApiGet } from "./BacklogApiEndpoint";

/**
 * Get Licence ライセンス情報の取得
 *
 * Returns licence.
 */
export function getLicence(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Space>> {
	return requestApiGet({
		config,
		path: "space/licence",
		context,
	});
}
