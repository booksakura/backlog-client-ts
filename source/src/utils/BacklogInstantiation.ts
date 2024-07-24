import { initBacklogService } from "./BacklogService";
import {
	type BacklogDIContainer,
	createContainer,
} from "./di/BacklogDIContainer";

const config: { container?: BacklogDIContainer } = {
	container: undefined,
};

export function resolve<T>(className: string, dependencies?: unknown): T {
	if (!config.container) {
		config.container = createContainer();
		initBacklogService(config.container);
	}
	return config.container.resolve(className, dependencies);
}
