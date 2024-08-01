export interface DeleteWikiPageParams {
    /** Wiki page ID WikiページのID */
    wikiId: number;
    /** True make to notify by Email ページの追加をメールで通知する場合はtrue */
    mailNotify?: string;
}
