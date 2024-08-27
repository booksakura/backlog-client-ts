"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContainer = createContainer;
const BacklogError_1 = require("../../errors/BacklogError");
function createContainer() {
    return new BacklogContainer();
}
class BacklogContainer {
    classMap;
    constructor() {
        this.classMap = new Map();
    }
    bind(className, classRef, dependencies) {
        const dep = dependencies ?? {};
        this.classMap.set(className, { classRef, dependencies: dep });
    }
    resolve(className, overrides) {
        const classInfo = this.classMap.get(className);
        if (!classInfo) {
            throw new BacklogError_1.BacklogError(`Class ${className} not found`);
        }
        const opt = overrides ?? {};
        const { classRef, dependencies } = classInfo;
        const resolved_dependencies = Object.keys(dependencies)
            .filter((k) => !Object.keys(opt).includes(k))
            .map((k) => {
            const dep = dependencies[k];
            return [k, dep()];
        });
        const options = Object.assign({}, Object.fromEntries(resolved_dependencies), opt);
        return new classRef(options);
    }
}
//# sourceMappingURL=BacklogDIContainer.js.map