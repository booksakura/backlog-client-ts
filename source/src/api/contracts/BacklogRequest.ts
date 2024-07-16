import type { BacklogConfig } from "../../BacklogConfig";

export interface BacklogRequest {
	get(context: BacklogConfig): Promise<string>;
}
