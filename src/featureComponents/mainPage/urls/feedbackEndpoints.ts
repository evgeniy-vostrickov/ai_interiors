import { serverUrl } from '@/src/const/serversUrl';

export const feedbackEndpoints = {
    sendFeedbackForm: `${serverUrl}/feedback`,
    sendFeedbackFormFile: `${serverUrl}/upload/feedback`,
};
