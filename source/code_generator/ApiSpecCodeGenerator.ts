import fs from "node:fs";
import { setTimeout } from "node:timers/promises";

function patch_workaround(doc: {
	name?: string;
	title?: string;
	role: string[];
	method?: string;
	endpoint?: string;
	deprecated: boolean;
}) {
	if (doc.name === "get-issue-participant-list") {
		// todo
		// doc.role = ["All"];
	}
	return doc;
}

const API_DOC_PATH = `
/docs/backlog/api/2/add-category/
/docs/backlog/api/2/add-comment-notification/
/docs/backlog/api/2/add-comment/
/docs/backlog/api/2/add-custom-field/
/docs/backlog/api/2/add-group/
/docs/backlog/api/2/add-issue-type/
/docs/backlog/api/2/add-issue/
/docs/backlog/api/2/add-list-item-for-list-type-custom-field/
/docs/backlog/api/2/add-project-administrator/
/docs/backlog/api/2/add-project-group/
/docs/backlog/api/2/add-project-team/
/docs/backlog/api/2/add-project-user/
/docs/backlog/api/2/add-project/
/docs/backlog/api/2/add-pull-request-comment/
/docs/backlog/api/2/add-pull-request/
/docs/backlog/api/2/add-recently-viewed-issue/
/docs/backlog/api/2/add-recently-viewed-wiki/
/docs/backlog/api/2/add-star/
/docs/backlog/api/2/add-status/
/docs/backlog/api/2/add-team/
/docs/backlog/api/2/add-user/
/docs/backlog/api/2/add-version-milestone/
/docs/backlog/api/2/add-watching/
/docs/backlog/api/2/add-webhook/
/docs/backlog/api/2/add-wiki-page/
/docs/backlog/api/2/attach-file-to-wiki/
/docs/backlog/api/2/count-comment/
/docs/backlog/api/2/count-issue/
/docs/backlog/api/2/count-notification/
/docs/backlog/api/2/count-user-received-stars/
/docs/backlog/api/2/count-watching/
/docs/backlog/api/2/count-wiki-page/
/docs/backlog/api/2/delete-category/
/docs/backlog/api/2/delete-comment/
/docs/backlog/api/2/delete-custom-field/
/docs/backlog/api/2/delete-group/
/docs/backlog/api/2/delete-issue-attachment/
/docs/backlog/api/2/delete-issue-type/
/docs/backlog/api/2/delete-issue/
/docs/backlog/api/2/delete-list-item-for-list-type-custom-field/
/docs/backlog/api/2/delete-project-administrator/
/docs/backlog/api/2/delete-project-group/
/docs/backlog/api/2/delete-project-team/
/docs/backlog/api/2/delete-project-user/
/docs/backlog/api/2/delete-project/
/docs/backlog/api/2/delete-pull-request-attachments/
/docs/backlog/api/2/delete-status/
/docs/backlog/api/2/delete-team/
/docs/backlog/api/2/delete-user/
/docs/backlog/api/2/delete-version/
/docs/backlog/api/2/delete-watching/
/docs/backlog/api/2/delete-webhook/
/docs/backlog/api/2/delete-wiki-page/
/docs/backlog/api/2/download-pull-request-attachment/
/docs/backlog/api/2/get-activity/
/docs/backlog/api/2/get-category-list/
/docs/backlog/api/2/get-comment-list/
/docs/backlog/api/2/get-comment/
/docs/backlog/api/2/get-custom-field-list/
/docs/backlog/api/2/get-file/
/docs/backlog/api/2/get-git-repository/
/docs/backlog/api/2/get-group-icon/
/docs/backlog/api/2/get-group/
/docs/backlog/api/2/get-issue-attachment/
/docs/backlog/api/2/get-issue-list/
/docs/backlog/api/2/get-issue-participant-list/
/docs/backlog/api/2/get-issue-type-list/
/docs/backlog/api/2/get-issue/
/docs/backlog/api/2/get-licence/
/docs/backlog/api/2/get-list-of-comment-notifications/
/docs/backlog/api/2/get-list-of-git-repositories/
/docs/backlog/api/2/get-list-of-groups/
/docs/backlog/api/2/get-list-of-issue-attachments/
/docs/backlog/api/2/get-list-of-linked-shared-files/
/docs/backlog/api/2/get-list-of-project-administrators/
/docs/backlog/api/2/get-list-of-pull-request-attachment/
/docs/backlog/api/2/get-list-of-recently-viewed-issues/
/docs/backlog/api/2/get-list-of-recently-viewed-projects/
/docs/backlog/api/2/get-list-of-recently-viewed-wikis/
/docs/backlog/api/2/get-list-of-shared-files-on-wiki/
/docs/backlog/api/2/get-list-of-shared-files/
/docs/backlog/api/2/get-list-of-teams/
/docs/backlog/api/2/get-list-of-webhooks/
/docs/backlog/api/2/get-list-of-wiki-attachments/
/docs/backlog/api/2/get-notification/
/docs/backlog/api/2/get-number-of-pull-request-comments/
/docs/backlog/api/2/get-number-of-pull-requests/
/docs/backlog/api/2/get-own-user/
/docs/backlog/api/2/get-priority-list/
/docs/backlog/api/2/get-project-disk-usage/
/docs/backlog/api/2/get-project-group-list/
/docs/backlog/api/2/get-project-icon/
/docs/backlog/api/2/get-project-list/
/docs/backlog/api/2/get-project-recent-updates/
/docs/backlog/api/2/get-project-team-list/
/docs/backlog/api/2/get-project-user-list/
/docs/backlog/api/2/get-project/
/docs/backlog/api/2/get-pull-request-comment/
/docs/backlog/api/2/get-pull-request-list/
/docs/backlog/api/2/get-pull-request/
/docs/backlog/api/2/get-rate-limit/
/docs/backlog/api/2/get-received-star-list/
/docs/backlog/api/2/get-recent-updates/
/docs/backlog/api/2/get-resolution-list/
/docs/backlog/api/2/get-space-disk-usage/
/docs/backlog/api/2/get-space-logo/
/docs/backlog/api/2/get-space-notification/
/docs/backlog/api/2/get-space/
/docs/backlog/api/2/get-status-list-of-project/
/docs/backlog/api/2/get-status-list/
/docs/backlog/api/2/get-team-icon/
/docs/backlog/api/2/get-team/
/docs/backlog/api/2/get-user-icon/
/docs/backlog/api/2/get-user-list/
/docs/backlog/api/2/get-user-recent-updates/
/docs/backlog/api/2/get-user/
/docs/backlog/api/2/get-version-milestone-list/
/docs/backlog/api/2/get-watching-list/
/docs/backlog/api/2/get-watching/
/docs/backlog/api/2/get-webhook/
/docs/backlog/api/2/get-wiki-page-attachment/
/docs/backlog/api/2/get-wiki-page-history/
/docs/backlog/api/2/get-wiki-page-list/
/docs/backlog/api/2/get-wiki-page-star/
/docs/backlog/api/2/get-wiki-page-tag-list/
/docs/backlog/api/2/get-wiki-page/
/docs/backlog/api/2/link-shared-files-to-issue/
/docs/backlog/api/2/link-shared-files-to-wiki/
/docs/backlog/api/2/mark-watching-as-read/
/docs/backlog/api/2/post-attachment-file/
/docs/backlog/api/2/read-notification/
/docs/backlog/api/2/remove-link-to-shared-file-from-issue/
/docs/backlog/api/2/remove-link-to-shared-file-from-wiki/
/docs/backlog/api/2/remove-wiki-attachment/
/docs/backlog/api/2/reset-unread-notification-count/
/docs/backlog/api/2/update-category/
/docs/backlog/api/2/update-comment/
/docs/backlog/api/2/update-custom-field/
/docs/backlog/api/2/update-group/
/docs/backlog/api/2/update-issue-type/
/docs/backlog/api/2/update-issue/
/docs/backlog/api/2/update-list-item-for-list-type-custom-field/
/docs/backlog/api/2/update-order-of-status/
/docs/backlog/api/2/update-project/
/docs/backlog/api/2/update-pull-request-comment-information/
/docs/backlog/api/2/update-pull-request/
/docs/backlog/api/2/update-space-notification/
/docs/backlog/api/2/update-status/
/docs/backlog/api/2/update-team/
/docs/backlog/api/2/update-user/
/docs/backlog/api/2/update-version-milestone/
/docs/backlog/api/2/update-watching/
/docs/backlog/api/2/update-webhook/
/docs/backlog/api/2/update-wiki-page/
`
	.split("\n")
	.map((v) => v.trim())
	.filter((v) => 0 < v.length)
	.filter((v) => !v.startsWith("#"));

function joinUrl(...pathnames: string[]): string {
	// normalize slash
	const path = pathnames
		.map((v) => v.replace(/(^\/)|(\/$)/g, ""))
		.filter((v) => 0 < v.length)
		.join("/");
	return `${path}`;
}

export class ApiSpec {
	constructor(
		public readonly doc_url: string | undefined,
		public readonly name: string | undefined,
		public readonly title: string | undefined,
		public readonly role: string[],
		public readonly method: string | undefined,
		public readonly endpoint: string | undefined,
		public readonly deprecated: boolean,
	) {}
	valid(): boolean {
		return !(
			this.name == null ||
			this.title == null ||
			this.role.length === 0 ||
			this.method == null ||
			this.endpoint == null
		);
	}
}

export class ApiSpecCodeGenerator {
	async getAllDocuments(): Promise<ApiSpec[]> {
		const datas: ApiSpec[] = [];
		const paths = API_DOC_PATH;
		for (const path of paths) {
			const url = `${joinUrl("https://developer.nulab.com/", path)}/`;
			console.log(`get spec: ${url}`);
			const doc = await this.getDoc(url);
			datas.push(
				new ApiSpec(
					url,
					doc.name,
					doc.title,
					doc.role,
					doc.method,
					doc.endpoint,
					doc.deprecated,
				),
			);
			await setTimeout(1500);
		}
		return datas;
	}

	private async getDoc(url: string) {
		const res = await fetch(url);

		const doc = await res.text();

		const h1Match = doc.match(
			/<h[12] id="(?!method|url)([^"]+)">(.*?)<\/h[12]>/,
		);
		const roleMatch = doc.match(
			/<h[23] id="role">Role<\/h[23]>\s*(?:<pre><code>([\s\S]*?)<\/code><\/pre>|<p>([\s\S]*?)<\/p>)/,
		);
		const methodMatch = doc.match(
			/<h[23] id="method">Method<\/h[23]>\s*<pre><code>([\s\S]*?)<\/code><\/pre>/,
		);
		const urlMatch = doc.match(
			/<h[23] id="url">URL<\/h[23]>\s*<pre><code>([\s\S]*?)<\/code><\/pre>/,
		);

		const deprecated = /title="Deprecated API"/.test(doc);

		const role = roleMatch?.at(1) || roleMatch?.at(2);
		const roles = role
			? role
					.split("\n")
					.map((v) => v.trim())
					.filter((v) => 0 < v.length)
			: [];

		const ret = {
			name: h1Match?.at(1)?.trim(),
			title: h1Match?.at(2)?.trim(),
			role: roles,
			method: methodMatch?.at(1)?.trim(),
			endpoint: urlMatch?.at(1)?.trim(),
			deprecated: deprecated,
		};

		return patch_workaround(ret);
	}
}
export interface CsvRecord {
	endpoint: string;
	method: string;
	name: string;
	path: string;
	note: string;
}
export class ApiEntityCsvGenerator {
	constructor(private csv_path: string) {}
	async readApiEntityCsv(): Promise<CsvRecord[]> {
		if (!fs.existsSync(this.csv_path)) {
			return [];
		}
		const contents = fs.readFileSync(this.csv_path, { encoding: "utf8" });
		const [head, ...rows] = contents.split(/\n/g);
		const heads = new Map(head.split(/,/g).map((v, i) => [v.trim(), i]));
		return rows
			.filter((v) => v !== "")
			.map((v) => v.split(/,/g))
			.map((data, _) => {
				return {
					endpoint: data[heads.get("endpoint") ?? -1],
					method: data[heads.get("method") ?? -1],
					name: data[heads.get("name") ?? -1],
					path: data[heads.get("path") ?? -1],
					note: data[heads.get("note") ?? -1],
				};
			});
	}

	async updateApiEntityCsv(documents: ApiSpec[]) {
		const csv_data = new Map<string, CsvRecord>(
			(await this.readApiEntityCsv()).map((v) => [this.ckey(v), v]),
		);

		const docs = new Map(
			documents.map((v) => {
				return [this.ckey(v), v];
			}),
		);

		for (const key of docs.keys()) {
			const d = docs.get(key);
			if (!d) {
				continue;
			}
			const c = csv_data.get(key);
			if (c) {
				c.name = d.name ?? "";
			} else {
				// new Record
				csv_data.set(this.ckey(d), {
					endpoint: d.endpoint ?? "",
					method: d.method ?? "",
					name: d.name ?? "",
					path: "",
					note: "",
				});
			}
		}

		for (const val of csv_data.values()) {
			if (!docs.has(this.ckey(val))) {
				// missing Record
				console.warn("not_found", val);
				if (!val.note.includes("not_found")) {
					val.note = `not_found${val.note ? ":" : ""}${val.note ?? ""}`;
				}
			}
		}

		const file_contents = [["endpoint", "method", "name", "path", "note"]]
			.concat(
				Array.from(csv_data.keys())
					.sort()
					.map((k) => csv_data.get(k))
					.filter((v) => v != null)
					.map((v) => {
						return [v.endpoint, v.method, v.name, v.path, v.note];
					}),
			)
			.map((v) => v.join(","))
			.join("\n");

		fs.writeFileSync(this.csv_path, file_contents, { encoding: "utf8" });
	}

	private ckey(v: { endpoint?: string; method?: string }) {
		return `${v.endpoint}@${v.method}`;
	}
}
