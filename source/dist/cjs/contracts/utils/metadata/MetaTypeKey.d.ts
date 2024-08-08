export interface MetaTypeKey<T> {
    readonly _dummy: T | null;
    isArrayType(): boolean;
    getMetaDataPath(): string;
}
