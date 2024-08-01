import type { HexColorString } from "../types/HexColorString";
export interface IssueStatus {
    readonly id: number;
    readonly projectId: number;
    readonly name: string;
    readonly color: HexColorString;
    readonly displayOrder: number;
}
