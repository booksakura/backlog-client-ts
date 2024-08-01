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
        ? createURLSearchParams(options.params, exclude)
        : undefined;
    return param;
}
export function requestApiGet(options) {
    const request = resolveBacklogContainer("BacklogRequest", {
        config: options.config,
    });
    const exclude = [];
    const api_path = createApiPath(options, exclude);
    const param = createApiParam(options, exclude);
    return request.get(api_path, param, options.context);
}
export function requestApiGetFile(options) {
    assert(options);
    assert(options.config);
    assert(options.path);
    const request = resolveBacklogContainer("BacklogRequest", {
        config: options.config,
    });
    return request.getFile(createApiPath(options, []), options.context);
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
    return request.post(api_path, undefined, param, options.context);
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
    return request.post(api_path, undefined, options.params, options.context);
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
    return request.postNoContent(api_path, undefined, param, options.context);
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
    return request.put(api_path, undefined, param, options.context);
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
    return request.patch(api_path, undefined, param, options.context);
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
    return request.delete(api_path, undefined, param, options.context);
}
//# sourceMappingURL=BacklogApiEndpoint.js.map