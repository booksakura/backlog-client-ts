"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataTypeInfo = void 0;
//
class MetadataTypeInfo {
    constructor(properties) {
        this.properties = properties;
        this.props = new Map(this.properties.map((v) => [String(v.getName()), v]));
    }
    matchType(value, options) {
        const match = this.matchTypeDetail(value);
        if (options === null || options === void 0 ? void 0 : options.strict) {
            return match.matchStrict;
        }
        return match.match;
    }
    matchTypeDetail(value) {
        // const defkeys = this.properties.map((v) => `${String(v.getName())}`);
        if (value == null || typeof value !== "object") {
            return {
                match: false,
                matchStrict: false,
                extraKeys: [],
                missingKeys: Array.from(this.props.keys()),
                differenceKeys: [],
            };
        }
        const extra_keys = new Set();
        const missing_keys = new Set();
        const difference_keys = [];
        const all_keys = new Set([
            ...this.props.keys(),
            ...Object.keys(value),
        ]);
        for (const datakey of all_keys) {
            const prop = this.props.get(datakey);
            if (!prop) {
                extra_keys.add(datakey);
                continue;
            }
            if (!(datakey in value)) {
                if (!prop.isOptional()) {
                    missing_keys.add(datakey);
                }
                continue;
            }
            const val = value[datakey];
            if (prop.matchProperty(val)) {
                continue;
            }
            difference_keys.push({
                key: datakey,
                expected: `${prop}`,
                actual: val,
            });
        }
        return {
            match: missing_keys.size === 0 && difference_keys.length === 0,
            matchStrict: missing_keys.size === 0 &&
                extra_keys.size === 0 &&
                difference_keys.length === 0,
            extraKeys: Array.from(extra_keys),
            missingKeys: Array.from(missing_keys),
            differenceKeys: difference_keys,
        };
    }
    getPropertyInfoByName(prop_name) {
        for (const element of this.properties) {
            if (`${String(element.getName())}` === `${String(prop_name)}`) {
                return element;
            }
        }
        return undefined;
    }
}
exports.MetadataTypeInfo = MetadataTypeInfo;
//# sourceMappingURL=MetadataTypeInfo.js.map