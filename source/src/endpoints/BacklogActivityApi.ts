import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Activity } from "../entities/Activity";
import type { ActivityTypeId } from "../types/ActivityTypeId";
import { requestApiGet } from "./BacklogApiEndpoint";

/**
 * Get Recent Updates 最近の更新の取得
 *
 * Returns recent updates in your space.
 */
export function getActivity(
	config: BacklogConfig,
	params: {
		activityId: number;
	},
	context?: BacklogApiContext,
): Promise<BacklogResponse<Activity>> {
	return requestApiGet({
		config,
		path: "activities/:activityId",
		params,
		context,
	});
}
