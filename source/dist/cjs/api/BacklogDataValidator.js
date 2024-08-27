"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogDataValidator = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogDataValidator {
    options;
    constructor(options) {
        this.options = options;
        (0, BacklogUtil_1.assert)(options);
        (0, BacklogUtil_1.assert)(options.response);
        (0, BacklogUtil_1.assert)(options.validate);
        (0, BacklogUtil_1.assert)(options.validate.entity_type_key);
    }
    getEntityMetadata() {
        const meta = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogMetadata");
        (0, BacklogUtil_1.assert)(meta);
        const metadata = meta.getEntityMetadata(this.options.validate.entity_type_key);
        return metadata;
    }
    async validate(options) {
        const errors = this._validate(options);
        return {
            isValid: errors.length === 0,
            errors: errors,
        };
    }
    _validate(options) {
        const errors = [];
        const metadata = this.getEntityMetadata();
        const data = this.options.response.data();
        const type_info_list = metadata.getAllTypeInfo();
        if (type_info_list.length === 0) {
            errors.push({
                message: `Entity Metadata Not Found: ${metadata.getTypeName()}`,
            });
        }
        const unset = (arr) => {
            const dup = {};
            Object.keys(arr).forEach((key, _) => {
                if (Array.isArray(arr[key])) {
                    if (arr[key].length === 0) {
                        return;
                    }
                }
                dup[key] = arr[key];
            });
            return dup;
        };
        const checkMessage = (d) => {
            const msgs = [];
            for (const type_info of type_info_list) {
                const c = type_info.matchTypeDetail(d);
                if (options?.strict) {
                    if (c.matchStrict) {
                        return [];
                    }
                }
                else {
                    if (c.match) {
                        return [];
                    }
                }
                msgs.push(c);
            }
            return msgs
                .map((v) => {
                return {
                    extraKeys: v.extraKeys,
                    missingKeys: v.missingKeys,
                    differenceKeys: v.differenceKeys,
                };
            })
                .map((v) => unset(v));
        };
        if (typeof data === "object") {
            if (metadata.isArrayType()) {
                if (Array.isArray(data)) {
                    for (let index = 0; index < data.length; index++) {
                        const d = data[index];
                        const msgs = checkMessage(d);
                        errors.push(...msgs.map((v) => {
                            return {
                                ...{ message: `${metadata.getTypeName()}[${index}]` },
                                ...v,
                            };
                        }));
                    }
                }
                else {
                    errors.push({
                        message: `Response Data is expected to be of type "Array", but got "${typeof data}"`,
                    });
                }
            }
            else {
                errors.push(...checkMessage(data).map((v) => {
                    return {
                        ...{ message: `${metadata.getTypeName()}` },
                        ...v,
                    };
                }));
            }
        }
        else {
            errors.push({
                message: `Response Data is expected to be of type "Object", but got "${typeof data}"`,
            });
        }
        return errors;
    }
}
exports.BacklogDataValidator = BacklogDataValidator;
//# sourceMappingURL=BacklogDataValidator.js.map