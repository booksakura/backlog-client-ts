"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataPropertyInfo = void 0;
class MetadataPropertyInfo {
    name;
    types;
    optional;
    constructor(name, types, optional) {
        this.name = name;
        this.types = types;
        this.optional = optional;
    }
    getName() {
        return this.name;
    }
    isOptional() {
        return this.optional;
    }
    matchProperty(value) {
        for (const type of this.types) {
            if (type.matchType(value)) {
                return true;
            }
        }
        return false;
    }
    toString() {
        return `${String(this.name)}${this.isOptional() ? "?" : ""}: ${this.types.join("|")}`;
    }
}
exports.MetadataPropertyInfo = MetadataPropertyInfo;
//# sourceMappingURL=MetadataPropertyInfo.js.map