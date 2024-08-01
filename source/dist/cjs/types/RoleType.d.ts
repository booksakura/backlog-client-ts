export declare const ROLE_TYPE: {
    readonly Admin: 1;
    readonly MemberOrGuest: 2;
    readonly MemberOrGuestForAddIssues: 3;
    readonly MemberOrGuestForViewIssues: 4;
};
export type RoleType = (typeof ROLE_TYPE)[keyof typeof ROLE_TYPE];
