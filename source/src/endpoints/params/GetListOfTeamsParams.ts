import type { Order } from "./Order";
import type { PaginateCount } from "./PaginateCount";

export interface GetListOfTeamsParams {
	order?: Order;
	offset?: number;
	count?: PaginateCount;
}
