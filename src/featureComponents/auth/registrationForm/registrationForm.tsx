'use client';
import React from 'react';
import '../authForms.scss';
import './registrationForm.scss';
import FormTextField from '@/src/uiComponents/formTextField/formTextField';
import Grid from '@mui/material/Unstable_Grid2';
import FormButton from '@/src/uiComponents/formButton/formButton';
import { useForm } from 'react-hook-form';
import { schema } from './helpers/schema';
import { defaultValuesForm } from './helpers/defaultValuesForm';
import { yupResolver } from '@hookform/resolvers/yup';
import Link from 'next/link';
import { Box } from '@mui/material';
import { CreateUserDto } from '@/src/dto/identity/user/createUserDto';
import ServerError from '../../../uiComponents/serverError/serverError';
import { useSubmitForm } from '@/src/hooks/useSubmitForm';
import { authEndpoints } from '../urls/authEndpoints';
import { useRouter } from 'next/navigation';
import { routes } from '@/src/const/listRoutes';

type TRegistrationFormInputs = CreateUserDto & { repeatPassword: string };

const RegistrationForm: React.FC = () => {
    const {
        control,
        handleSubmit,
        formState: { isValid },
    } = useForm<TRegistrationFormInputs>({
        defaultValues: defaultValuesForm,
        resolver: yupResolver(schema),
        mode: 'onTouched',
    });
    const router = useRouter();

    const prepareData = (dataFromForm: TRegistrationFormInputs) => {
        return { email: dataFromForm.email, password: dataFromForm.password };
    };

    const afterSuccessfulFormSubmitting = (response: Response) => {
        router.push(routes.loginPage);
    };

    const afterFailedFormSubmitting = () => {};

    const { isResponseOK, isSending, serverError, onSubmit } = useSubmitForm<TRegistrationFormInputs, CreateUserDto>(
        authEndpoints.register,
        prepareData,
        afterSuccessfulFormSubmitting,
        afterFailedFormSubmitting,
    );

    return (
        <Box className="registration-form__container">
            <form className="registration-form" onSubmit={handleSubmit(onSubmit)}>
                <Grid container columns={24} justifyContent={'center'}>
                    <Grid xs={10} lg={8} minWidth="372px">
                        <FormTextField
                            formName="registration"
                            name="email"
                            placeholder="Введите ваш e-mail"
                            control={control}
                            labelText="E-mail"
                            labelColor="black"
                            required={true}
                            isDisabled={isSending}
                        />
                        <FormTextField
                            formName="registration"
                            name="password"
                            placeholder="Введите пароль"
                            control={control}
                            labelText="Пароль"
                            labelColor="black"
                            required={true}
                            isDisabled={isSending}
                            type="password"
                        />
                        <FormTextField
                            formName="registration"
                            name="repeatPassword"
                            placeholder="Повторите пароль"
                            control={control}
                            labelText="Повтор пароля"
                            labelColor="black"
                            required={true}
                            isDisabled={isSending}
                            type="password"
                        />
                        <FormButton buttonText="Зарегистрироваться" buttonColor="secondary" disabled={!isValid} isSending={isSending} />
                        <Box className="login-form__ref login-ref">
                            <Link href={routes.loginPage}>Войти</Link>
                        </Box>
                    </Grid>
                </Grid>
            </form>
            {!isResponseOK && <ServerError serverError={serverError} />}
        </Box>
    );
};

export default RegistrationForm;
