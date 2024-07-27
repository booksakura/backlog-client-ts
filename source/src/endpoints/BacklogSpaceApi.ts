import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { SpaceActivity } from "../entities/Activity";
import type { Space } from "../entities/Space";
import { requestApiGet, requestApiGetFile } from "./BacklogApiEndpoint";
import type { GetRecentUpdatesParams } from "./params/GetRecentUpdatesParams";

/**
 * Get Space スペース情報の取得
 *
 * Returns information about your space.
 */
export function getSpace(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Space>> {
	return requestApiGet({
		config,
		path: "space",
		context,
	});
}

/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
export function getRecentUpdates(
	config: BacklogConfig,
	params?: GetRecentUpdatesParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<SpaceActivity[]>> {
	return requestApiGet({
		config,
		path: "space/activities",
		params,
		context,
	});
}

/**
 * Get Space Logo スペースアイコン画像の取得
 *
 * Returns logo image of your space.
 */
export function getSpaceLogo(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<BacklogHttpResponse>> {
	return requestApiGetFile({
		config,
		path: "space/image",
		context,
	});
}
