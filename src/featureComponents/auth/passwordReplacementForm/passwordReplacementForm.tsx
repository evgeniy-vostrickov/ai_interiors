'use client';
import React, { useEffect } from 'react';
import './passwordReplacementForm.scss';
import { useForm } from 'react-hook-form';
import { useSubmitForm } from '@/src/hooks/useSubmitForm';
import { yupResolver } from '@hookform/resolvers/yup';
import { Box, Stack } from '@mui/material';
import { RefreshPasswordDto } from '@/src/dto/identity/user/refreshPasswordDto';
import { defaultValuesForm } from './helpers/defaultValuesForm';
import { schema } from './helpers/schema';
import { authEndpoints } from '../urls/authEndpoints';
import Grid from '@mui/material/Unstable_Grid2';
import FormTextField from '@/src/uiComponents/formTextField/formTextField';
import FormButton from '@/src/uiComponents/formButton/formButton';
import ServerError from '@/src/uiComponents/serverError/serverError';
import UserDataBlock from './userDataBlock/userDataBlock';

type TPasswordReplacementFormInputs = RefreshPasswordDto;

const PasswordReplacementForm = () => {
    const {
        control,
        handleSubmit,
        reset,
        watch,
        getFieldState,
        trigger,
        formState: { isValid, isDirty },
    } = useForm<TPasswordReplacementFormInputs>({
        defaultValues: defaultValuesForm,
        resolver: yupResolver(schema),
        mode: 'onTouched',
    });
    const newPassword = watch('newPassword');

    const resetForm = () => {
        clearFormState();
        reset();
    };

    const prepareData = (dataFromForm: TPasswordReplacementFormInputs) => dataFromForm;

    const afterSuccessfulFormSubmitting = (response: Response) => {
        resetForm();
    };

    const afterFailedFormSubmitting = () => {};

    const { isResponseOK, isSending, serverError, onSubmit, clearFormState } = useSubmitForm<TPasswordReplacementFormInputs, RefreshPasswordDto>(
        authEndpoints.passwordReplacement,
        prepareData,
        afterSuccessfulFormSubmitting,
        afterFailedFormSubmitting,
    );

    useEffect(() => {
        if (getFieldState('newPasswordDuplicate').isTouched) {
            trigger('newPasswordDuplicate');
        }
    }, [newPassword]);

    return (
        <>
            <Box className="password-replacement-form__wrapper">
                <form className="password-replacement-form" onSubmit={handleSubmit(onSubmit)}>
                    <Grid container columns={24} justifyContent={'center'}>
                        <Grid xs={12} lg={10} minWidth="372px">
                            <UserDataBlock />
                            <FormTextField
                                formName="passwordReplacement"
                                name="oldPassword"
                                placeholder="Введите текущий пароль"
                                control={control}
                                labelText="Текущий пароль"
                                labelColor="black"
                                required={true}
                                isDisabled={isSending}
                                type="password"
                            />
                            <FormTextField
                                formName="passwordReplacement"
                                name="newPassword"
                                placeholder="Введите новый пароль"
                                control={control}
                                labelText="Новый пароль"
                                labelColor="black"
                                required={true}
                                isDisabled={isSending}
                                type="password"
                            />
                            <FormTextField
                                formName="passwordReplacement"
                                name="newPasswordDuplicate"
                                placeholder="Введите повтор нового пароля"
                                control={control}
                                labelText="Повтор нового пароля"
                                labelColor="black"
                                required={true}
                                isDisabled={isSending}
                                type="password"
                            />
                            <Stack direction="row" gap={2.5} className="password-replacement-form__buttons">
                                <FormButton buttonText="Сохранить" buttonColor="secondary" disabled={!isValid} isSending={isSending} />
                                <FormButton buttonText="Отмена" buttonColor="info" disabled={!isDirty || isSending} onClickButton={resetForm} />
                            </Stack>
                        </Grid>
                    </Grid>
                </form>
            </Box>
            {!isResponseOK && <ServerError serverError={serverError} />}
        </>
    );
};

export default PasswordReplacementForm;
