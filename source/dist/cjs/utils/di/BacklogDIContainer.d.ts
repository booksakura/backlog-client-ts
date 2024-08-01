export type BacklogDependenciesType = {
    [key: string]: () => unknown;
};
export interface Constructor<T> {
    new (options?: unknown): T;
}
export declare function createContainer(): BacklogDIContainer;
export interface BacklogDIContainer {
    bind(className: string, classRef: unknown, dependencies?: BacklogDependenciesType): void;
    resolve<T>(className: string, dependencies?: unknown): T;
}
