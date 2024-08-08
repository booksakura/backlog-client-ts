"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BacklogDataValidator = void 0;
const BacklogUtil_1 = require("../utils/BacklogUtil");
class BacklogDataValidator {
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
    validate(options) {
        return __awaiter(this, void 0, void 0, function* () {
            const errors = this._validate(options);
            return {
                isValid: errors.length === 0,
                errors: errors,
            };
        });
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
                if (options === null || options === void 0 ? void 0 : options.strict) {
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
                            return Object.assign({ message: `${metadata.getTypeName()}[${index}]` }, v);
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
                    return Object.assign({ message: `${metadata.getTypeName()}` }, v);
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