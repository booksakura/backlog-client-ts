import type { DateTimeTzString } from "../types/DateTimeTzString";
import type { Language } from "../types/Language";
import type { RoleType } from "../types/RoleType";
import type { NulabAccount } from "./NulabAccount";
export interface User {
    readonly id: number;
    readonly userId: string;
    readonly name: string;
    readonly roleType: RoleType;
    readonly lang: Language;
    readonly nulabAccount: NulabAccount;
    readonly mailAddress: string;
    readonly keyword: string;
    readonly lastLoginTime: DateTimeTzString;
}
