export interface MetadataPropertyInfo<T> {
    getName(): keyof T;
    isOptional(): boolean;
    matchProperty(value: unknown): boolean;
    toString(): string;
}
