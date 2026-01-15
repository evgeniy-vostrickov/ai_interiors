import { CreateFeedbackFormDto } from '@/src/dto/feedbackForm/createFeedbackFormDto';

export type TFormInputs = CreateFeedbackFormDto & { isPrivacyPolicy: boolean; fileContent?: File };
