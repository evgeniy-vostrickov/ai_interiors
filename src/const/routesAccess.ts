import { TUserRole } from '../hooks/useAuth';
import { TListRoutesNames } from './listRoutes';

type TUserAccess = {
    [key: string]: Array<TUserRole>;
};

const userAccess: TUserAccess = {
    forAllUser: ['Unauth', 'User', 'Admin'],
    forAuthUser: ['User', 'Admin'],
    forAdminUser: ['Admin'],
    forUserOnly: ['User'],
};

type TRoutesAccess = {
    [key in TListRoutesNames]: Array<TUserRole>;
};

export const routesAccess: TRoutesAccess = {
    mainPage: userAccess.forAllUser,
    loginPage: userAccess.forAllUser,
    registerPage: userAccess.forAllUser,
    editorPage: userAccess.forAllUser,
    accountPage: userAccess.forUserOnly,
    albumPage: userAccess.forAuthUser,
    stylesSettingsPage: userAccess.forAdminUser,
    objectSettingsPage: userAccess.forAdminUser,
    usersSettingsPage: userAccess.forAdminUser,
    youtrackSettingsPage: userAccess.forAdminUser,
    forbiddenPage: userAccess.forAllUser,
};
