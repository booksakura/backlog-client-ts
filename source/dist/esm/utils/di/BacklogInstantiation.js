import { initBacklogService } from "../BacklogService";
import { createContainer, } from "./BacklogDIContainer";
const config = {
    container: undefined,
};
function getContainerInstance() {
    if (!config.container) {
        config.container = createContainer();
        initBacklogService(config.container);
    }
    return config.container;
}
export function resolve(className, dependencies) {
    return getContainerInstance().resolve(className, dependencies);
}
export function bind(className, classRef, dependencies) {
    getContainerInstance().bind(className, classRef, dependencies);
}
//# sourceMappingURL=BacklogInstantiation.js.map