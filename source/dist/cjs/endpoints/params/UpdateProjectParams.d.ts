import type { TextFormattingRule } from "../../types/TextFormattingRule";
export interface UpdateProjectParams {
    /** Project ID or Project Key プロジェクトのID または プロジェクトキー */
    projectIdOrKey: string | number;
    /** Project Name プロジェクト名 */
    name?: string;
    /** Project Key プロジェクトキー */
    key?: string;
    /** Enable chart チャートを使用するかどうか */
    chartEnabled?: boolean;
    /** Consider Resolved and statuses after as Closed 「処理済み」以降を「完了」とみなすどうか */
    useResolvedForChart?: boolean;
    /** Enable subtasking 親子課題を使用するかどうか */
    subtaskingEnabled?: boolean;
    /** Allow project administrators to manage each other プロジェクト管理者も他のプロジェクト管理者を指定可能にする */
    projectLeaderCanEditProjectLeader?: boolean;
    /** Enable Wiki Wikiを使用するかどうか */
    useWiki?: boolean;
    /** Enable shared files 共有ファイルを使用するかどうか */
    useFileSharing?: boolean;
    /** Enable Wiki tree view Wikiツリー表示を有効にするかどうか */
    useWikiTreeView?: boolean;
    /** Enable Subversion Subversionを使用するかどうか */
    useSubversion?: boolean;
    /** Enable Git Gitを使用するかどうか */
    useGit?: boolean;
    /** Display images in Wikis in their original size Wikiの画像をオリジナルのサイズで表示するかどうか */
    useOriginalImageSizeAtWiki?: boolean;
    /** Formatting rules “backlog” or “markdown” テキスト整形のルール backlog または markdown */
    textFormattingRule?: TextFormattingRule;
    /** Archive this project プロジェクトの一覧に表示するかどうか */
    archived?: boolean;
    /** Enable priorities, versions and milestones 優先度、マイルストーン、発生バージョンを使用するかどうか */
    useDevAttributes?: boolean;
}
