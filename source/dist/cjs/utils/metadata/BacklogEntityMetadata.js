"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogEntityMetadata = void 0;
class BacklogEntityMetadata {
    constructor(key, type_name, type_info_list) {
        this.key = key;
        this.type_name = type_name;
        this.type_info_list = type_info_list;
    }
    isArrayType() {
        return this.key.isArrayType();
    }
    isUnionType() {
        return 2 <= this.type_info_list.length;
    }
    getPath() {
        return this.key.getMetaDataPath();
    }
    getTypeName() {
        return this.type_name;
    }
    validate(value, options) {
        if (this.isArrayType()) {
            if ((options === null || options === void 0 ? void 0 : options.strict) && !Array.isArray(value)) {
                return false;
            }
            if (Array.isArray(value)) {
                for (const d of value) {
                    if (!this.matchType(d, options)) {
                        return false;
                    }
                }
                return true;
            }
        }
        return this.matchType(value, options);
    }
    matchType(value, options) {
        for (const type_info of this.type_info_list) {
            if (type_info.matchType(value, options)) {
                return true;
            }
        }
        return false;
    }
    getTypeInfo(value, options) {
        return this.type_info_list.filter((v) => v.matchType(value, options));
    }
    getAllTypeInfo() {
        return [...this.type_info_list];
    }
}
exports.BacklogEntityMetadata = BacklogEntityMetadata;
//# sourceMappingURL=BacklogEntityMetadata.js.map