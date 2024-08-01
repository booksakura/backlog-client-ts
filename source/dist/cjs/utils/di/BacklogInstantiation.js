"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolve = resolve;
exports.bind = bind;
const BacklogService_1 = require("../BacklogService");
const BacklogDIContainer_1 = require("./BacklogDIContainer");
const config = {
    container: undefined,
};
function getContainerInstance() {
    if (!config.container) {
        config.container = (0, BacklogDIContainer_1.createContainer)();
        (0, BacklogService_1.initBacklogService)(config.container);
    }
    return config.container;
}
function resolve(className, dependencies) {
    return getContainerInstance().resolve(className, dependencies);
}
function bind(className, classRef, dependencies) {
    getContainerInstance().bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogInstantiation.js.map