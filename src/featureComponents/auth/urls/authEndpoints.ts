import { authServerUrl } from '@/src/const/serversUrl';

export const authEndpoints = {
    register: `${authServerUrl}/account/register`,
    login: `${authServerUrl}/account/sign-in`,
    passwordReplacement: `${authServerUrl}/account/refresh-password`,
};
