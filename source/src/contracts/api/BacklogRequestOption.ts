export type BacklogRequestOption = {
	method?: string;
	headers?: Headers;
	body?: FormData | URLSearchParams;
	mode?: "cors" | "no-cors" | "same-origin";
	signal?: AbortSignal;
};

// export type BacklogRequestContext = {
// 	headers?: Headers;
// 	mode?: "cors" | "no-cors" | "same-origin";
// 	signal?: AbortSignal;
// };
