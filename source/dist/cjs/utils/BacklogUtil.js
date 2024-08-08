"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveBacklogContainer = void 0;
exports.joinUrlPath = joinUrlPath;
exports.parseHttpWWWAuthenticate = parseHttpWWWAuthenticate;
exports.parseHttpContentType = parseHttpContentType;
exports.createURLSearchParams = createURLSearchParams;
exports.cloneHeader = cloneHeader;
exports.bindBacklogContainer = bindBacklogContainer;
exports.assert = assert;
exports.loadBacklogMetadata = loadBacklogMetadata;
const BacklogAssertionError_1 = require("../errors/BacklogAssertionError");
const BacklogInstantiation_1 = require("./di/BacklogInstantiation");
const MetaLoader_1 = require("./metadata/loader/MetaLoader");
/**
 * join url path
 * @param pathnames url path
 * @returns path
 */
function joinUrlPath(...pathnames) {
    // normalize slash
    const path = pathnames
        .map((v) => v.replace(/(^\/)|(\/$)/g, ""))
        .filter((v) => 0 < v.length)
        .join("/");
    return `/${path}`;
}
function parseHttpWWWAuthenticate(http_www_authenticate_header) {
    var _a, _b;
    const pattern = /^\s*([^\s+]+)(\s+.+)?$/;
    const match = (http_www_authenticate_header || "").match(pattern);
    if (!match) {
        return {
            scheme: "",
            params: new Map(),
        };
    }
    const scheme = match[1];
    const params_string = ((_a = match[2]) === null || _a === void 0 ? void 0 : _a.trim()) || "";
    const params_pattern = /([^\s+=,]+)(?:\=("[^"]*"|[^\s+=,]*))?/g;
    const params = new Map();
    let lastIndex = -1;
    while (true) {
        const param_match = params_pattern.exec(params_string);
        if (param_match === null || lastIndex === params_pattern.lastIndex) {
            break;
        }
        lastIndex = params_pattern.lastIndex;
        params.set(param_match[1], (_b = param_match[2]) !== null && _b !== void 0 ? _b : "");
    }
    return {
        scheme: scheme,
        params: params,
    };
}
function parseHttpContentType(http_content_type_header) {
    const pattern = /^([^;]+)(?:;\s*(.*))?$/;
    const match = (http_content_type_header || "").match(pattern);
    if (!match) {
        return {
            mediaType: "",
            params: new Map(),
        };
    }
    const mediaType = match[1].trim();
    const params_string = match[2] ? match[2].trim() : "";
    const params_pattern = /(\w+)=([^;]+)/g;
    const params = new Map();
    while (true) {
        const param_match = params_pattern.exec(params_string);
        if (param_match === null) {
            break;
        }
        params.set(param_match[1].trim(), param_match[2].trim());
    }
    return {
        mediaType: mediaType,
        params: params,
    };
}
function createURLSearchParams(condition, exclude) {
    const param = new URLSearchParams();
    const exclude_prop = exclude !== null && exclude !== void 0 ? exclude : [];
    Object.keys(condition).forEach((key, _) => {
        if (!exclude_prop.includes(key)) {
            const value = condition[key];
            if (Array.isArray(value)) {
                value.forEach((item, _) => param.append(`${key}[]`, item));
            }
            else if (value !== undefined) {
                param.append(key, String(value));
            }
        }
    });
    return param;
}
function cloneHeader(headers) {
    if (!headers) {
        return new Headers();
    }
    if (headers instanceof Headers) {
        return new Headers(Array.from(headers.entries()));
    }
    return new Headers(headers);
}
const resolveBacklogContainer = (className, dependencies) => {
    return (0, BacklogInstantiation_1.resolve)(className, dependencies);
};
exports.resolveBacklogContainer = resolveBacklogContainer;
function bindBacklogContainer(className, classRef, dependencies) {
    (0, BacklogInstantiation_1.bind)(className, classRef, dependencies);
}
function assert(condition) {
    if (!condition) {
        throw new BacklogAssertionError_1.BacklogAssertionError();
    }
}
function loadBacklogMetadata() {
    (0, MetaLoader_1.loadMetadata)();
}
// export function isBrowser(){
// 	return ![typeof window, typeof document].includes('undefined');
// }
// export function mergeHeader(
// 	...headers: (Headers | [string, string][] | undefined)[]
// ): Headers {
// 	const header = new Headers();
// 	headers.forEach((h, _) => {
// 		if (!h) {
// 			return;
// 		}
// 		let list: [string, string][] = [];
// 		if (h instanceof Headers) {
// 			list = Array.from(h.entries());
// 		} else {
// 			list = h;
// 		}
// 		list.forEach((v, _) => {
// 			header.append(v[0], v[1]);
// 		});
// 	});
// 	return header;
// }
//# sourceMappingURL=BacklogUtil.js.map