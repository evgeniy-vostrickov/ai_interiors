'use client';
import React, { useState } from 'react';
import './feedbackForm.scss';
import { useForm, SubmitHandler } from 'react-hook-form';
import { TFormInputs } from './tFeedbackForm';
import Grid from '@mui/material/Unstable_Grid2';
import FormFileField from './formFileField/formFileField';
import { yupResolver } from '@hookform/resolvers/yup';
import FormCheckboxField from './formCheckboxField/formCheckboxField';
import { schema } from './helpers/schema';
import QueryResult from './queryResult/queryResult';
import { defaultValuesForm } from './helpers/defaultValuesForm';
import FormButton from '../../../uiComponents/formButton/formButton';
import FormTextField from '../../../uiComponents/formTextField/formTextField';
import { Box } from '@mui/material';
import { feedbackEndpoints } from '../urls/feedbackEndpoints';
import { useFetch } from '@/src/hooks/useFetch';

const FeedbackForm: React.FC = () => {
    const {
        control,
        handleSubmit,
        reset,
        formState: { isValid },
    } = useForm<TFormInputs>({
        defaultValues: defaultValuesForm,
        resolver: yupResolver(schema),
        mode: 'onTouched',
    });
    const [isSending, setIsSending] = useState(false);
    const [isResponseOK, setIsResponseOK] = useState<boolean | null>(null);
    const fetchData = useFetch();

    const errorSubmittingForm = () => {
        setIsResponseOK(false);
        setIsSending(false);
    };

    const successfulSubmittingForm = () => {
        setIsResponseOK(true);
        setIsSending(false);
        reset();
    };

    const onSubmit: SubmitHandler<TFormInputs> = async (dataFromForm) => {
        setIsSending(true);
        let response: Response;

        try {
            if (dataFromForm.fileContent) {
                const file = dataFromForm.fileContent;
                const formData = new FormData();
                formData.append('file', file);
                response = await fetchData(feedbackEndpoints.sendFeedbackFormFile, 'POST', {}, formData);

                const fileGuid = await response.json();
                dataFromForm.file = fileGuid;
            } else {
                delete dataFromForm.file;
            }

            const dataJSON = JSON.stringify(dataFromForm);
            response = await fetchData(feedbackEndpoints.sendFeedbackForm, 'POST', { 'Content-type': 'application/json' }, dataJSON);

            if (response.ok) {
                successfulSubmittingForm();
            } else {
                errorSubmittingForm();
            }
        } catch (error) {
            errorSubmittingForm();
        }
    };

    return (
        <>
            <form className="feedback-form" onSubmit={handleSubmit(onSubmit)}>
                <Grid container columns={24}>
                    <Grid xs={24} lg={20} lgOffset={2}>
                        <Grid container columns={24} spacing={{ lg: '120px', xs: '44px' }}>
                            <Grid xs={12}>
                                <FormTextField
                                    key="name"
                                    formName="feedback"
                                    name="name"
                                    placeholder="Ваше имя"
                                    control={control}
                                    labelText="Имя"
                                    labelColor="white"
                                    required={true}
                                    isDisabled={isSending}
                                />
                                <FormTextField
                                    key="company"
                                    formName="feedback"
                                    name="company"
                                    placeholder="Название компании"
                                    control={control}
                                    labelText="Компания"
                                    labelColor="white"
                                    isDisabled={isSending}
                                />
                                <FormTextField
                                    key="position"
                                    formName="feedback"
                                    name="position"
                                    placeholder="Должность в компании"
                                    control={control}
                                    labelText="Должность в компании"
                                    labelColor="white"
                                    isDisabled={isSending}
                                />
                                <FormTextField
                                    key="description"
                                    formName="feedback"
                                    name="description"
                                    placeholder="Введите описание задачи"
                                    control={control}
                                    labelText="Задача"
                                    labelColor="white"
                                    required={true}
                                    multiline={true}
                                    isDisabled={isSending}
                                />
                            </Grid>
                            <Grid xs={12}>
                                <FormTextField
                                    key="email"
                                    formName="feedback"
                                    name="email"
                                    placeholder="Ваше e-mail"
                                    control={control}
                                    labelText="E-mail"
                                    labelColor="white"
                                    required={true}
                                    isDisabled={isSending}
                                />
                                <FormTextField
                                    key="phone"
                                    formName="feedback"
                                    name="phone"
                                    placeholder="Ваш телефон"
                                    control={control}
                                    labelText="Телефон"
                                    labelColor="white"
                                    required={true}
                                    isDisabled={isSending}
                                />
                                <FormFileField key="fileContent" name="fileContent" control={control} isResponseOK={isResponseOK} isDisabled={isSending} />
                                <FormCheckboxField name="isPrivacyPolicy" control={control} isDisabled={isSending} />
                                <FormButton buttonText="Отправить" buttonColor="secondary" disabled={!isValid} isSending={isSending} />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </form>
            {isResponseOK !== null ? <QueryResult isResponseOK={isResponseOK} /> : <Box className="feedback-form__response"></Box>}
        </>
    );
};

export default FeedbackForm;
