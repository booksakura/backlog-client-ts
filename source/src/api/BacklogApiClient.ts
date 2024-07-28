import type { BacklogConfig } from "../contracts/BacklogConfig";
import type { BacklogApiClient as BacklogApiClientContract } from "../contracts/api/BacklogApiClient";
import type { BacklogApiContext } from "../contracts/api/BacklogApiContext";
import type { BacklogHttpResponse } from "../contracts/api/BacklogHttpResponse";
import type { BacklogResponse } from "../contracts/api/BacklogResponse";
import { getActivity } from "../endpoints/BacklogActivityApi";
import {
	addIssue,
	getIssue,
	getIssueList,
	getPriorityList,
	getResolutionList,
} from "../endpoints/BacklogIssueApi";
import { getLicence } from "../endpoints/BacklogLicenseApi";
import {
	addProject,
	addProjectAdministrator,
	addProjectUser,
	addStatus,
	deleteProject,
	deleteProjectAdministrator,
	deleteProjectUser,
	deleteStatus,
	getListOfProjectAdministrators,
	getProject,
	getProjectIcon,
	getProjectList,
	getProjectRecentUpdates,
	getStatusListOfProject,
	updateOrderOfStatus,
	updateProject,
	updateStatus,
} from "../endpoints/BacklogProjectApi";
import { getProjectUserList } from "../endpoints/BacklogProjectApi";
import {
	getRecentUpdates,
	getSpace,
	getSpaceDiskUsage,
	getSpaceLogo,
	getSpaceNotification,
	postAttachmentFile,
	updateSpaceNotification,
} from "../endpoints/BacklogSpaceApi";
import { getListOfTeams } from "../endpoints/BacklogTeamApi";
import {
	addRecentlyViewedIssue,
	addRecentlyViewedWiki,
	countUserReceivedStars,
	getListOfRecentlyViewedIssues,
	getListOfRecentlyViewedProjects,
	getListOfRecentlyViewedWikis,
	getOwnUser,
	getReceivedStarList,
	getUser,
	getUserList,
	getUserRecentUpdates,
} from "../endpoints/BacklogUserApi";
import { getUserIcon } from "../endpoints/BacklogUserApi";
import type { AddIssueParams } from "../endpoints/params/AddIssueParams";
import type { AddProjectAdministratorParams } from "../endpoints/params/AddProjectAdministratorParams";
import type { AddProjectParams } from "../endpoints/params/AddProjectParams";
import type { AddProjectUserParams } from "../endpoints/params/AddProjectUserParams";
import type { AddRecentlyViewedIssueParams } from "../endpoints/params/AddRecentlyViewedIssueParams";
import type { AddRecentlyViewedWikiParams } from "../endpoints/params/AddRecentlyViewedWikiParams";
import type { AddStatusParams } from "../endpoints/params/AddStatusParams";
import type { CountUserReceivedStarsParams } from "../endpoints/params/CountUserReceivedStarsParams";
import type { DeleteProjectAdministratorParams } from "../endpoints/params/DeleteProjectAdministratorParams";
import type { DeleteProjectParams } from "../endpoints/params/DeleteProjectParams";
import type { DeleteProjectUserParams } from "../endpoints/params/DeleteProjectUserParams";
import type { DeleteStatusParams } from "../endpoints/params/DeleteStatusParams";
import type { GetIssueListParams } from "../endpoints/params/GetIssueListParams";
import type { GetListOfProjectAdministratorsParams } from "../endpoints/params/GetListOfProjectAdministratorsParams";
import type { GetListOfRecentlyViewedIssuesParams } from "../endpoints/params/GetListOfRecentlyViewedIssuesParams";
import type { GetListOfRecentlyViewedProjectsParams } from "../endpoints/params/GetListOfRecentlyViewedProjectsParams";
import type { GetListOfRecentlyViewedWikisParams } from "../endpoints/params/GetListOfRecentlyViewedWikisParams";
import type { GetListOfTeamsParams } from "../endpoints/params/GetListOfTeamsParams";
import type { GetProjectIconParams } from "../endpoints/params/GetProjectIconParams";
import type { GetProjectListParams } from "../endpoints/params/GetProjectListParams";
import type { GetProjectParams } from "../endpoints/params/GetProjectParams";
import type { GetProjectRecentUpdatesParams } from "../endpoints/params/GetProjectRecentUpdatesParams";
import type { GetProjectUserListParams } from "../endpoints/params/GetProjectUserListParams";
import type { GetReceivedStarListParams } from "../endpoints/params/GetReceivedStarListParams";
import type { GetRecentUpdatesParams } from "../endpoints/params/GetRecentUpdatesParams";
import type { GetStatusListOfProjectParams } from "../endpoints/params/GetStatusListOfProjectParams";
import type { GetUserRecentUpdatesParams } from "../endpoints/params/GetUserRecentUpdatesParams";
import type { UpdateOrderOfStatusParams } from "../endpoints/params/UpdateOrderOfStatusParams";
import type { UpdateProjectParams } from "../endpoints/params/UpdateProjectParams";
import type { UpdateSpaceNotificationParams } from "../endpoints/params/UpdateSpaceNotificationParams";
import type { UpdateStatusParams } from "../endpoints/params/UpdateStatusParams";
import type { Activity } from "../entities/Activity";
import type { AttachmentFile } from "../entities/AttachmentFile";
import type { Issue } from "../entities/Issue";
import type { IssueStatus } from "../entities/IssueStatus";
import type { Priority } from "../entities/Priority";
import type { Project } from "../entities/Project";
import type { ProjectActivity } from "../entities/ProjectActivity";
import type { ProjectStatus } from "../entities/ProjectStatus";
import type { RecentlyViewedIssue } from "../entities/RecentlyViewedIssue";
import type { RecentlyViewedProject } from "../entities/RecentlyViewedProject";
import type { RecentlyViewedWiki } from "../entities/RecentlyViewedWiki";
import type { Resolution } from "../entities/Resolution";
import type { Space } from "../entities/Space";
import type { SpaceActivity } from "../entities/SpaceActivity";
import type { SpaceNotification } from "../entities/SpaceNotification";
import type { Star } from "../entities/Star";
import type { Team } from "../entities/Team";
import type { User } from "../entities/User";
import type { UserActivity } from "../entities/UserActivity";
import type { TailType } from "../utils/TailType";

export class BacklogApiClient implements BacklogApiClientContract {
	private readonly config: BacklogConfig;
	constructor(options: { readonly config: BacklogConfig }) {
		this.config = options.config;
	}

	getSpace(context?: BacklogApiContext): Promise<BacklogResponse<Space>> {
		return this.currying(getSpace)(context);
	}

	getSpaceLogo(
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogHttpResponse>> {
		return this.currying(getSpaceLogo)(context);
	}

	getRecentUpdates(
		params?: GetRecentUpdatesParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<SpaceActivity[]>> {
		return this.currying(getRecentUpdates)(params, context);
	}

	getSpaceNotification(
		context?: BacklogApiContext,
	): Promise<BacklogResponse<SpaceNotification>> {
		return this.currying(getSpaceNotification)(context);
	}

	updateSpaceNotification(
		params: UpdateSpaceNotificationParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<SpaceNotification>> {
		return this.currying(updateSpaceNotification)(params, context);
	}

	getSpaceDiskUsage(
		context?: BacklogApiContext,
	): Promise<BacklogResponse<SpaceNotification>> {
		return this.currying(getSpaceDiskUsage)(context);
	}

	postAttachmentFile(
		params: {
			contents: Blob | string;
			filename?: string;
		},
		context?: BacklogApiContext,
	): Promise<BacklogResponse<AttachmentFile>> {
		return this.currying(postAttachmentFile)(params, context);
	}

	getUserList(context?: BacklogApiContext): Promise<BacklogResponse<User[]>> {
		return this.currying(getUserList)(context);
	}

	getUser(
		params: {
			userId: number;
		},
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User>> {
		return this.currying(getUser)(params, context);
	}

	getUserRecentUpdates(
		params: GetUserRecentUpdatesParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<UserActivity[]>> {
		return this.currying(getUserRecentUpdates)(params, context);
	}

	getReceivedStarList(
		params: GetReceivedStarListParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Star[]>> {
		return this.currying(getReceivedStarList)(params, context);
	}

	countUserReceivedStars(
		params: CountUserReceivedStarsParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Star[]>> {
		return this.currying(countUserReceivedStars)(params, context);
	}

	getListOfRecentlyViewedIssues(
		params?: GetListOfRecentlyViewedIssuesParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<RecentlyViewedIssue[]>> {
		return this.currying(getListOfRecentlyViewedIssues)(params, context);
	}

	addRecentlyViewedIssue(
		params: AddRecentlyViewedIssueParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Issue>> {
		return this.currying(addRecentlyViewedIssue)(params, context);
	}

	getListOfRecentlyViewedProjects(
		params?: GetListOfRecentlyViewedProjectsParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<RecentlyViewedProject[]>> {
		return this.currying(getListOfRecentlyViewedProjects)(params, context);
	}

	getListOfRecentlyViewedWikis(
		params?: GetListOfRecentlyViewedWikisParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<RecentlyViewedWiki[]>> {
		return this.currying(getListOfRecentlyViewedWikis)(params, context);
	}

	addRecentlyViewedWiki(
		params: AddRecentlyViewedWikiParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<RecentlyViewedWiki>> {
		return this.currying(addRecentlyViewedWiki)(params, context);
	}

	getStatusListOfProject(
		params: GetStatusListOfProjectParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<ProjectStatus[]>> {
		return this.currying(getStatusListOfProject)(params, context);
	}

	getPriorityList(
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Priority[]>> {
		return this.currying(getPriorityList)(context);
	}

	getResolutionList(
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Resolution[]>> {
		return this.currying(getResolutionList)(context);
	}

	getProjectList(
		params?: GetProjectListParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Project[]>> {
		return this.currying(getProjectList)(params, context);
	}

	addProject(
		params: AddProjectParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Project>> {
		return this.currying(addProject)(params, context);
	}

	getProject(
		params: GetProjectParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Project>> {
		return this.currying(getProject)(params, context);
	}

	updateProject(
		params: UpdateProjectParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Project>> {
		return this.currying(updateProject)(params, context);
	}

	deleteProject(
		params: DeleteProjectParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Project>> {
		return this.currying(deleteProject)(params, context);
	}

	getProjectIcon(
		params: GetProjectIconParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogHttpResponse>> {
		return this.currying(getProjectIcon)(params, context);
	}

	getProjectRecentUpdates(
		params: GetProjectRecentUpdatesParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<ProjectActivity[]>> {
		return this.currying(getProjectRecentUpdates)(params, context);
	}

	addProjectUser(
		params: AddProjectUserParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User>> {
		return this.currying(addProjectUser)(params, context);
	}

	getProjectUserList(
		params: GetProjectUserListParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User[]>> {
		return this.currying(getProjectUserList)(params, context);
	}

	deleteProjectUser(
		params: DeleteProjectUserParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User>> {
		return this.currying(deleteProjectUser)(params, context);
	}

	addProjectAdministrator(
		params: AddProjectAdministratorParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User>> {
		return this.currying(addProjectAdministrator)(params, context);
	}

	getListOfProjectAdministrators(
		params: GetListOfProjectAdministratorsParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User[]>> {
		return this.currying(getListOfProjectAdministrators)(params, context);
	}

	deleteProjectAdministrator(
		params: DeleteProjectAdministratorParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<User>> {
		return this.currying(deleteProjectAdministrator)(params, context);
	}

	addStatus(
		params: AddStatusParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<IssueStatus>> {
		return this.currying(addStatus)(params, context);
	}

	updateStatus(
		params: UpdateStatusParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<IssueStatus>> {
		return this.currying(updateStatus)(params, context);
	}

	deleteStatus(
		params: DeleteStatusParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<IssueStatus>> {
		return this.currying(deleteStatus)(params, context);
	}

	updateOrderOfStatus(
		params: UpdateOrderOfStatusParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<IssueStatus[]>> {
		return this.currying(updateOrderOfStatus)(params, context);
	}

	getLicence(context?: BacklogApiContext): Promise<BacklogResponse<Space>> {
		return this.currying(getLicence)(context);
	}

	getOwnUser(context?: BacklogApiContext): Promise<BacklogResponse<User>> {
		return this.currying(getOwnUser)(context);
	}

	getUserIcon(
		params: {
			userId: number;
		},
		context?: BacklogApiContext,
	): Promise<BacklogResponse<BacklogHttpResponse>> {
		return this.currying(getUserIcon)(params, context);
	}

	getIssueList(
		params?: GetIssueListParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Issue[]>> {
		return this.currying(getIssueList)(params, context);
	}

	getIssue(
		params: {
			issueIdOrKey: string | number;
		},
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Issue>> {
		return this.currying(getIssue)(params, context);
	}

	addIssue(
		params: AddIssueParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Issue>> {
		return this.currying(addIssue)(params, context);
	}

	getListOfTeams(
		params?: GetListOfTeamsParams,
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Team>> {
		return this.currying(getListOfTeams)(params, context);
	}

	getActivity(
		params: {
			activityId: number;
		},
		context?: BacklogApiContext,
	): Promise<BacklogResponse<Activity>> {
		return this.currying(getActivity)(params, context);
	}

	// biome-ignore lint/suspicious/noExplicitAny: <explanation>
	private currying<T extends (config: BacklogConfig, ...args: any[]) => any>(
		func: T,
	) {
		return (...args: TailType<Parameters<T>>) => func(this.config, ...args);
	}
}
