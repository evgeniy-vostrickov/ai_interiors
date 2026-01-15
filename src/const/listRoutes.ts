export const routes = {
    mainPage: '/',
    loginPage: '/login',
    registerPage: '/register',
    editorPage: '/editor',
    accountPage: '/account',
    albumPage: '/album',
    stylesSettingsPage: '/settings/configurestyles',
    objectSettingsPage: '/settings/configureobjects',
    usersSettingsPage: '/settings/controlusers',
    youtrackSettingsPage: '/settings/youtrack',
    forbiddenPage: '/forbidden',
} as const;
export type TListRoutes = (typeof routes)[keyof typeof routes];
export type TListRoutesNames = keyof typeof routes;
