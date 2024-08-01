export interface BacklogHttpResponse {
    readonly ok: boolean;
    readonly headers: Headers;
    getStatus(): number;
    getHeader(name: string): string;
    getWWWAuthenticate(): {
        scheme: string;
        params: Map<string, string>;
    };
    getContentType(): {
        mediaType: string;
        params: Map<string, string>;
    };
    getRateLimitLimit(): number;
    getRateLimitRemaining(): number;
    getRateLimitReset(): number;
    text(): Promise<string>;
    json(): Promise<unknown>;
    blob(): Promise<Blob>;
    arrayBuffer(): Promise<ArrayBuffer>;
}
