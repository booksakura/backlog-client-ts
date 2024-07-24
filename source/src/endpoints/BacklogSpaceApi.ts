import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Space } from "../entities";
import { requestApiGet } from "./BacklogApiEndpoint";

/**
 * Get Space スペース情報の取得
 *
 * Returns information about your space.
 */
export function getSpace(
	config: BacklogConfig,
): Promise<BacklogResponse<Space>> {
	return requestApiGet({
		config,
		path: "space",
	});
}
