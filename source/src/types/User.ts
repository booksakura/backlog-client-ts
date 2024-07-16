import type { Language } from "./Language";
import type { NulabAccount } from "./NulabAccount";
import type { RoleType } from "./RoleType";

export interface User {
	readonly id: number;
	readonly userId: string;
	readonly name: string;
	readonly roleType: RoleType;
	readonly lang: Language;
	readonly nulabAccount: NulabAccount;
	readonly mailAddress: string;
	readonly lastLoginTime: string;
}
