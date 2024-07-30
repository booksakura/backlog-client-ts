import type { Project } from "./Project";

export type UserNotificationProject = Omit<Project, "useSubversion" | "useGit">;
