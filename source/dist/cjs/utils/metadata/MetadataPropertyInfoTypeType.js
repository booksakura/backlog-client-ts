"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataPropertyInfoTypeType = void 0;
class MetadataPropertyInfoTypeType {
    type;
    constructor(type) {
        this.type = type;
    }
    matchType(value) {
        switch (this.type) {
            case "unknown":
                // any
                return true;
            case "null":
                return value === null;
            case "undefined":
                return value === undefined;
            case "boolean":
                return typeof value === "boolean";
            case "number":
                return typeof value === "number";
            case "string":
                return typeof value === "string";
            case "array":
                return Array.isArray(value);
            case "object":
                return typeof value === "object";
        }
    }
    toString() {
        return this.type;
    }
}
exports.MetadataPropertyInfoTypeType = MetadataPropertyInfoTypeType;
//# sourceMappingURL=MetadataPropertyInfoTypeType.js.map