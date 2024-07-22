export interface BacklogHttpFetcher {
	fetch(url: string | URL, options: object): Promise<Response>;
}
