export function isSimilarRoute(routeOne: string, routeTwo: string) {
	// Extract pathname from each route (remove query params and hash fragments)
	const pathOne = routeOne.split("?")[0].split("#")[0].trim();
	const pathTwo = routeTwo.split("?")[0].split("#")[0].trim();

	return pathOne.includes(pathTwo) || pathTwo.includes(pathOne);
}
