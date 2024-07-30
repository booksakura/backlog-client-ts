export type AddStarParams =
	| {
			/** Issue ID 課題のID */
			issueId: number;
	  }
	| {
			/** Comment ID コメントのID */
			commentId: number;
	  }
	| {
			/** Wiki page ID WikiページのId */
			wikiId: number;
	  }
	| {
			/** Pull request ID プルリクエストのID */
			pullRequestId: number;
	  }
	| {
			/** Pull request comment ID プルリクエストコメントのID */
			pullRequestCommentId: number;
	  };
