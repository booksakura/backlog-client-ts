import type { TextFormattingRule } from "../types/TextFormattingRule";
export interface Project {
    readonly id: number;
    readonly projectKey: string;
    readonly name: string;
    readonly chartEnabled: boolean;
    readonly useResolvedForChart: boolean;
    readonly subtaskingEnabled: boolean;
    readonly projectLeaderCanEditProjectLeader: boolean;
    readonly useWiki: boolean;
    readonly useFileSharing: boolean;
    readonly useWikiTreeView: boolean;
    readonly useSubversion: boolean;
    readonly useGit: boolean;
    readonly useOriginalImageSizeAtWiki: boolean;
    readonly textFormattingRule: TextFormattingRule;
    readonly archived: boolean;
    readonly displayOrder: number;
    readonly useDevAttributes: boolean;
}
