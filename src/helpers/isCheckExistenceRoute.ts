import { routes, TListRoutes } from '../const/listRoutes';

export const isCheckExistenceRoute = (route: TListRoutes) => Object.values(routes).includes(route);
