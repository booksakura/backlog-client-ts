import type { Project } from "./Project";

export type ActivityProject = Omit<Project, "useSubversion" | "useGit">;
