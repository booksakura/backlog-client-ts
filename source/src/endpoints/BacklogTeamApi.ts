import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { Team } from "../entities/Team";
import { requestApiGet } from "./BacklogApiEndpoint";
import type { GetListOfTeamsParams } from "./params/GetListOfTeamsParams";

/**
 * Get List of Teams チーム一覧の取得
 *
 * Returns list of teams.
 */
export function getListOfTeams(
	config: BacklogConfig,
	params?: GetListOfTeamsParams,
	context?: BacklogApiContext,
): Promise<BacklogResponse<Team>> {
	return requestApiGet({
		config,
		path: "teams",
		params,
		context,
	});
}
