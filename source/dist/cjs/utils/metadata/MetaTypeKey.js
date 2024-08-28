"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetaTypeKey = void 0;
class MetaTypeKey {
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
exports.MetaTypeKey = MetaTypeKey;
//# sourceMappingURL=MetaTypeKey.js.map