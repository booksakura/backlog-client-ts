"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestApiGet = requestApiGet;
exports.requestApiGetFile = requestApiGetFile;
exports.requestApiPost = requestApiPost;
exports.requestApiPostData = requestApiPostData;
exports.requestApiPostNoContent = requestApiPostNoContent;
exports.requestApiPut = requestApiPut;
exports.requestApiPatch = requestApiPatch;
exports.requestApiDelete = requestApiDelete;
const BacklogUtil_1 = require("../utils/BacklogUtil");
function v2path(path) {
    return (0, BacklogUtil_1.joinUrlPath)("/api/v2/", path);
}
function replaceUrlPath(options, exclude) {
    const path = options.path;
    const params = options.params;
    return path.replace(/:[a-z0-9_]+/gi, (matched) => {
        const key = matched.slice(1); // Remove the ':' prefix
        if (params) {
            if (key in params) {
                const val = (params[key] || "").toString();
                exclude.push(String(key));
                return encodeURIComponent(val);
            }
        }
        throw new Error(`Param ${String(key)} not found: ${path}`);
    });
}
function createApiPath(options, exclude) {
    const path = options.params ? replaceUrlPath(options, exclude) : options.path;
    const api_path = v2path(path);
    return api_path;
}
function createApiParam(options, exclude) {
    const param = options.params
        ? (0, BacklogUtil_1.createURLSearchParams)(options.params, exclude)
        : undefined;
    return param;
}
function requestApiGet(options) {
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.get(api_path, param, options.context);
}
function requestApiGetFile(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    return request.getFile(createApiPath(options, []), options.context);
}
function requestApiPost(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.post(api_path, undefined, param, options.context);
}
function requestApiPostData(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const api_path = createApiPath({
        path: options.path,
    }, []);
    return request.post(api_path, undefined, options.params, options.context);
}
function requestApiPostNoContent(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.postNoContent(api_path, undefined, param, options.context);
}
function requestApiPut(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.put(api_path, undefined, param, options.context);
}
function requestApiPatch(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.patch(api_path, undefined, param, options.context);
}
function requestApiDelete(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.delete(api_path, undefined, param, options.context);
}
//# sourceMappingURL=BacklogApiEndpoint.js.map