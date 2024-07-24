import type { BacklogResponse } from "./BacklogResponse";
import type { User } from "../../entities/User";

export interface BacklogApiClient {
	getOwnUser(): Promise<BacklogResponse<User>>;
}
