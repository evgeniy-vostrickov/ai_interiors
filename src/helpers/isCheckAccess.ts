import { routes, TListRoutes, TListRoutesNames } from '../const/listRoutes';
import { routesAccess } from '../const/routesAccess';
import { TUserRole } from '../hooks/useAuth';

export const isCheckAccess = (route: TListRoutes, role: TUserRole) => {
    const routeName = Object.keys(routes).find((key) => routes[key as TListRoutesNames] === route);
    return routesAccess[routeName as TListRoutesNames].includes(role);
};
