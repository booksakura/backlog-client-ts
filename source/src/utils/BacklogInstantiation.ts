import { initBacklogService } from "../BacklogService";
import { container } from "./di/BacklogDIContainer";

export function resolve<T>(className: string, dependencies?: unknown): T {
	return container.resolve(className, dependencies);
}

initBacklogService();
