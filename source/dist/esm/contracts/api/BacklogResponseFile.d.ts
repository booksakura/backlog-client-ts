export interface BacklogResponseFile {
    text(): Promise<string>;
    json(): Promise<unknown>;
    blob(): Promise<Blob>;
    arrayBuffer(): Promise<ArrayBuffer>;
}
