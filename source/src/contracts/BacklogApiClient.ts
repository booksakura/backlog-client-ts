import type { User } from "types/User";
import type { BacklogResponse } from "contracts/BacklogResponse";

export interface BacklogApiClient{
	getOwnUser() : Promise<BacklogResponse<User>>;
}
