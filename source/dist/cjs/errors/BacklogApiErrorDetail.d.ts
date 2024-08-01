export declare class BacklogApiErrorDetail {
    readonly message: string;
    readonly code: number;
    readonly moreInfo: string;
    constructor(options: {
        message: string;
        code: number;
        moreInfo: string;
    });
    toString(): string;
}
