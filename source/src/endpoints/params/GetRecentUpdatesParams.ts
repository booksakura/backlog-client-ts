import type { ActivityTypeId } from "../../types/ActivityTypeId";
import type { Order } from "./Order";
import type { PaginateCount } from "./PaginateCount";

export interface GetRecentUpdatesParams {
	activityTypeId?: ActivityTypeId[];
	minId?: number;
	maxId?: number;
	order?: Order;
	count?: PaginateCount;
}
