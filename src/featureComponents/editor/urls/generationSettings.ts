import { serverUrl } from '@/src/const/serversUrl';

export const requestsForGetGenerationSettings = {
    getListStyles: `${serverUrl}/interior-styles`,
    changeVisibilityListStyles: `${serverUrl}/interior-styles/change-visibility`,
    getListObjects: `${serverUrl}/interior-objects`,
    getStyleImage: (id: string) => `${serverUrl}/images/interior-style/${id}`,
    getObjectImage: (id: string) => `${serverUrl}/images/interior-object/${id}`,
};
