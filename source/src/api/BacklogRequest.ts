import type { BacklogConfig } from "../BacklogConfig";
import type { BacklogRequest as BacklogRequestIf } from "./contracts/BacklogRequest";

export class BacklogRequest implements BacklogRequestIf {
	public async get(config: BacklogConfig): Promise<string> {
		return config.getBaseUrl().hostname;
	}

	public async request(config: BacklogConfig): Promise<string> {
		return config.getBaseUrl().hostname;
	}
}
