export class MetaTypeKey {
    path;
    _dummy;
    constructor(path) {
        this.path = path;
        this._dummy = null;
    }
    isArrayType() {
        return this.path.endsWith("[]");
    }
    getMetaDataPath() {
        return this.path.replace(/\[\]$/, "");
    }
}
//# sourceMappingURL=MetaTypeKey.js.map