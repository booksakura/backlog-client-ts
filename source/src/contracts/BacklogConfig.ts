export interface BacklogConfig {
	getBaseUrl(): URL;
	getApiKey(): string | undefined;
	getAccessToken(): string | undefined;
}
