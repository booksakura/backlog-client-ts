import type { BacklogConfig } from "./BacklogConfig";
import type { BacklogRequest as BacklogRequestIf } from "./api/contracts/BacklogRequest";
import { BacklogRequest } from "./api/BacklogRequest";

export class BacklogClient {
	private readonly request: BacklogRequestIf;
	constructor(
		private readonly config: BacklogConfig,
		req?: BacklogRequestIf,
	) {
		if (req == null) {
			this.request = new BacklogRequest();
		} else {
			this.request = req;
		}
	}
}
