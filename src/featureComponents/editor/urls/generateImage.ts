import { serverUrl } from '@/src/const/serversUrl';

export const imageGenerateRequests = {
    sendImage: `${serverUrl}/upload/generation-image`,
    sendMask: `${serverUrl}/upload/generation-mask`,
    generateInteriors: `${serverUrl}/interiors-generation`,
    getGeneratedImage: (id: string) => `${serverUrl}/interiors-generation/${id}`,
    getImageInfo: (id: string) => `${serverUrl}/interiors-generation/info/${id}`,
    getListMyImages: `${serverUrl}/interiors-generation/user-interiors`,
    generateImageSignalr: `${serverUrl}/status-hub`,
};
