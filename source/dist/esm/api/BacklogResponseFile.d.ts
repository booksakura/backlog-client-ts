import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponseFile as BacklogResponseFileContract } from "../contracts/api/BacklogResponseFile";
export declare class BacklogResponseFile implements BacklogResponseFileContract {
    private options;
    constructor(options: {
        response: BacklogHttpResponse;
    });
    text(): Promise<string>;
    json(): Promise<unknown>;
    blob(): Promise<Blob>;
    arrayBuffer(): Promise<ArrayBuffer>;
}
