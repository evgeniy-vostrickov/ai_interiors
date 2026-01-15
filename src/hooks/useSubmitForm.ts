import { useState } from 'react';
import { FieldValues, SubmitHandler } from 'react-hook-form';
import { useFetch } from './useFetch';

export const useSubmitForm = <T extends FieldValues, I>(
    url: string,
    prepareData: (dataFromForm: T) => I,
    afterSuccessfulFormSubmitting: (response: Response) => void,
    afterFailedFormSubmitting: () => void,
) => {
    const [isSending, setIsSending] = useState(false);
    const [serverError, setServerError] = useState<string>('');
    const [isResponseOK, setIsResponseOK] = useState<boolean | null>(null);
    const fetchData = useFetch();

    const clearFormState = () => {
        setServerError('');
        setIsResponseOK(null);
    };

    const errorSubmittingForm = (error: string) => {
        setIsResponseOK(false);
        setServerError(error);
        afterFailedFormSubmitting();
    };

    const successfulSubmittingForm = (response: Response) => {
        setIsResponseOK(true);
        setServerError('');
        afterSuccessfulFormSubmitting(response);
    };

    const onSubmit: SubmitHandler<T> = async (dataFromForm) => {
        setIsSending(true);
        try {
            const dataFormModification = prepareData(dataFromForm);
            const dataJSON = JSON.stringify(dataFormModification);
            const response = await fetchData(url, 'POST', { 'Content-type': 'application/json' }, dataJSON);
            if (response.ok) {
                successfulSubmittingForm(response);
            } else {
                const responseBody = await response.json();
                const error: string = response.status === 400 ? Object.values(responseBody.errors)[0] : responseBody.error;
                errorSubmittingForm(error);
            }
        } catch (error) {
            errorSubmittingForm('Сервер временно недоступен, пожалуйста, попробуйте позже');
        }
        setIsSending(false);
    };

    return { isResponseOK, isSending, serverError, onSubmit, clearFormState };
};
