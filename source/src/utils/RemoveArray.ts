export type RemoveArray<T> = T extends (infer U)[] ? U : T;
