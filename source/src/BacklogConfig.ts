export class BacklogConfig {
	constructor(
		private host: string | URL,
		private apiKey: string,
	) {}

	getBaseUrl(): URL {
		if (this.host instanceof URL) {
			return this.host;
		}
		return new URL(`https://${this.host}`);
	}

	getApiKey(): string {
		return this.apiKey;
	}
}
