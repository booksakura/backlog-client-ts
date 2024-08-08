import type { MetaTypeKey as MetaTypeKeyContract } from "../../contracts/utils/metadata/MetaTypeKey";
export declare class MetaTypeKey<T> implements MetaTypeKeyContract<T> {
    readonly path: string;
    readonly _dummy: T | null;
    constructor(path: string);
    isArrayType(): boolean;
    getMetaDataPath(): string;
}
