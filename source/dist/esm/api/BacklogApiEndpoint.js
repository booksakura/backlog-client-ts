import { BacklogError } from "../errors/BacklogError";
import { assert, createURLSearchParams, joinUrlPath, resolveBacklogContainer, } from "../utils/BacklogUtil";
function v2path(path) {
    return joinUrlPath("/api/v2/", path);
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
        throw new BacklogError(`Param ${String(key)} not found: ${path}`);
    });
}
function createApiPath(options, exclude) {
    const path = options.params ? replaceUrlPath(options, exclude) : options.path;
    const api_path = v2path(path);
    return api_path;
}
function createApiParam(options, exclude) {
    const param = options.params
        ? createURLSearchParams(options.params, exclude)
        : undefined;
    return param;
}
function createInternalOption(options) {
    const internal = {
        endpoint: v2path(options.path),
    };
    return internal;
}
export function requestApiGet(options) {
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiGetFile(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiPost(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiPostData(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiPostNoContent(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiPut(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiPatch(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function requestApiDelete(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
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
export function createUploadParam(options) {
    assert(options.params);
    assert(options.params.contents);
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