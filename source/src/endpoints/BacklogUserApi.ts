import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { User } from "../entities/User";
import { requestApiGet, requestApiGetFile } from "./BacklogApiEndpoint";

/**
 * Get Own User 認証ユーザー情報の取得
 *
 * Returns own information about user.
 */
export function getOwnUser(
	config: BacklogConfig,
	context?: BacklogApiContext,
): Promise<BacklogResponse<User>> {
	return requestApiGet({
		config,
		path: "users/myself",
		context: context,
	});
}

/**
 * Get User Icon ユーザーアイコンの取得
 *
 * Downloads user icon.
 */
export function getUserIcon(
	config: BacklogConfig,
	params: {
		userId: number;
	},
	context?: BacklogApiContext,
): Promise<BacklogResponse<BacklogHttpResponse>> {
	return requestApiGetFile({
		config,
		path: "users/:userId/icon",
		params,
		context,
	});
}
