import { type BacklogDependenciesType, type Constructor } from "./BacklogDIContainer";
export declare function resolve<T>(className: string, dependencies?: unknown): T;
export declare function bind(className: string, classRef: Constructor<unknown>, dependencies?: BacklogDependenciesType): void;
