export const ROLE_TYPE = {
	Admin: 1,
	MemberOrGuest: 2,
	MemberOrGuestForAddIssues: 3,
	MemberOrGuestForViewIssues: 4,
} as const;

export type RoleType = (typeof ROLE_TYPE)[keyof typeof ROLE_TYPE];
