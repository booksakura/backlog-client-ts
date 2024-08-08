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
exports.createUploadParam = createUploadParam;
const BacklogError_1 = require("../errors/BacklogError");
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
        throw new BacklogError_1.BacklogError(`Param ${String(key)} not found: ${path}`);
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
function createInternalOption(options) {
    const internal = {
        endpoint: v2path(options.path),
    };
    return internal;
}
function requestApiGet(options) {
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.get({
        path: api_path,
        query: param,
        context: options.context,
        internal: createInternalOption(options),
    });
}
function requestApiGetFile(options) {
    (0, BacklogUtil_1.assert)(options);
    (0, BacklogUtil_1.assert)(options.config);
    (0, BacklogUtil_1.assert)(options.path);
    const request = (0, BacklogUtil_1.resolveBacklogContainer)("BacklogRequest", {
        config: options.config,
    });
    return request.getFile({
        path: createApiPath(options, []),
        context: options.context,
        internal: {
            endpoint: v2path(options.path),
        },
    });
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
    return request.post({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.post({
        path: api_path,
        query: undefined,
        body: options.params,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.postNoContent({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.put({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.patch({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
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
    return request.delete({
        path: api_path,
        query: undefined,
        body: param,
        context: options.context,
        internal: createInternalOption(options),
    });
}
function createUploadParam(options) {
    (0, BacklogUtil_1.assert)(options.params);
    (0, BacklogUtil_1.assert)(options.params.contents);
    let contents = options.params.contents;
    let filename = options.params.filename;
    if (contents instanceof File) {
        if (!filename) {
            filename = contents.name;
        }
    }
    else if (contents instanceof Blob) {
        // NOP
    }
    else {
        contents = new Blob([contents], { type: "text/plain" });
    }
    return {
        contents,
        filename,
    };
}
//# sourceMappingURL=BacklogApiEndpoint.js.map