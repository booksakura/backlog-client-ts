import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import type { User } from "../entities/User";

export interface BacklogApiClient {
	getOwnUser(): Promise<BacklogResponse<User>>;
}
