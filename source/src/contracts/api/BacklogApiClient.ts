import type { User } from "../../entities/User";
import type { BacklogResponse } from "./BacklogResponse";

// todo add method
export interface BacklogApiClient {
	getOwnUser(): Promise<BacklogResponse<User>>;
}
