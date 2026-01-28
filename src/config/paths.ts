import type { FileRoutesByTo } from "@/routeTree.gen";

type Route = FileRoutesByTo[keyof FileRoutesByTo]["path"];

export const paths = {
	home: {
		getHref: () => "/" as Route,
	},
	auth: {
		login: {
			getHref: () => "/" as Route,
		},
	},
	app: {
		root: {
			getHref: () => "/home" as Route,

			calendar: {
				// this will get the users calendar
				getHref: (calendarId: string) =>
					`/home/calendar?id=${encodeURIComponent(calendarId)}`,
			},
		},

		workspace: {
			getHref: () => "/workspace" as Route,
			room: {
				getHref: (workspaceId: string) =>
					`/workspace?id=${encodeURIComponent(workspaceId)}`,
			},
		},
	},
} as const;
