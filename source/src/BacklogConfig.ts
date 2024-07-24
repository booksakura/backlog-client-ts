import type { BacklogConfig as BacklogConfigContract } from "./contracts/BacklogConfig";

export class BacklogConfig implements BacklogConfigContract {
	constructor(
		private options:
			| { host: string | URL; apiKey: string }
			| { host: string | URL; accessToken: string },
	) {}

	getBaseUrl(): URL {
		if (this.options.host instanceof URL) {
			return this.options.host;
		}
		return new URL(`https://${this.options.host}`);
	}

	getApiKey(): string | undefined {
		return "apiKey" in this.options ? this.options.apiKey : undefined;
	}

	getAccessToken(): string | undefined {
		return "accessToken" in this.options ? this.options.accessToken : undefined;
	}
}
