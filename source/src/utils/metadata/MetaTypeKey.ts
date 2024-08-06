export class MetaTypeKey<T> {
	public readonly _dummy: T | null;
	constructor(public readonly path: string) {
		this._dummy = null;
	}

	isArrayType(): boolean {
		return this.path.endsWith("[]");
	}

	getMetaDataPath(): string {
		return this.path.replace(/\[\]$/, "");
	}
}
