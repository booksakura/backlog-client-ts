import type { BacklogHttpFetcher as BacklogHttpFetcherContracts } from "../contracts/utils/BacklogHttpFetcher";

export class BacklogHttpFetcher implements BacklogHttpFetcherContracts {
	async fetch(url: string | URL, options: object): Promise<Response> {
		return fetch(url, options);
	}
}
