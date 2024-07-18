import type { BacklogConfig } from "contracts/BacklogConfig";
import type {
	BacklogResponse as BacklogResponseContract
} from "contracts/BacklogResponse";
import type {
	RequestOption
} from "contracts/BacklogRequest";


export class BacklogResponse<T> implements BacklogResponseContract<T> {

	constructor(private context: { config: BacklogConfig },private request: {
		url: string,
		options: RequestOption
	}, private response: T) {

	}

	get(): T {
		return this.response;
	}

}
