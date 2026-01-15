'use client';
import React from 'react';
import { useToken } from '@/src/hooks/useToken';
import '../authForms.scss';
import './loginForm.scss';
import Grid from '@mui/material/Unstable_Grid2';
import { useSubmitForm } from '@/src/hooks/useSubmitForm';
import { UserDto } from '@/src/dto/identity/user/userDto';
import FormTextField from '@/src/uiComponents/formTextField/formTextField';
import { useForm } from 'react-hook-form';
import FormButton from '@/src/uiComponents/formButton/formButton';
import { Box } from '@mui/material';
import Link from 'next/link';
import ServerError from '@/src/uiComponents/serverError/serverError';
import { useRouter } from 'next/navigation';
import { defaultValuesForm } from './helpers/defaultValuesForm';
import { schema } from './helpers/schema';
import { yupResolver } from '@hookform/resolvers/yup';
import { authEndpoints } from '../urls/authEndpoints';
import { routes } from '@/src/const/listRoutes';

type TLoginFormInputs = UserDto;
type TLoginForm = {
    setTokenInCookieStorage: (token: string) => void;
};

const LoginForm: React.FC<TLoginForm> = ({ setTokenInCookieStorage }) => {
    const router = useRouter();
    const { onChangeToken } = useToken();
    const {
        control,
        handleSubmit,
        formState: { isValid },
    } = useForm<TLoginFormInputs>({
        defaultValues: defaultValuesForm,
        resolver: yupResolver(schema),
        mode: 'onTouched',
    });

    const prepareData = (dataFromForm: TLoginFormInputs) => dataFromForm;

    const afterSuccessfulFormSubmitting = async (response: Response) => {
        const responseBody = await response.json();
        const token = responseBody.accessToken;
        onChangeToken(token);
        setTokenInCookieStorage(token);
        router.back();
    };

    const afterFailedFormSubmitting = () => {};

    const { isResponseOK, isSending, serverError, onSubmit } = useSubmitForm<TLoginFormInputs, UserDto>(
        authEndpoints.login,
        prepareData,
        afterSuccessfulFormSubmitting,
        afterFailedFormSubmitting,
    );

    return (
        <Box className="login-form__container">
            <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
                <Grid container columns={24} justifyContent={'center'}>
                    <Grid xs={10} lg={8} minWidth="372px">
                        <FormTextField
                            formName="login"
                            name="email"
                            placeholder="Введите ваш e-mail"
                            control={control}
                            labelText="E-mail"
                            labelColor="black"
                            required={true}
                            isDisabled={isSending}
                        />
                        <FormTextField
                            formName="login"
                            name="password"
                            placeholder="Введите ваш пароль"
                            control={control}
                            labelText="Пароль"
                            labelColor="black"
                            required={true}
                            isDisabled={isSending}
                            type="password"
                        />
                        <FormButton buttonText="Войти" buttonColor="secondary" disabled={!isValid} isSending={isSending} />
                        <Box className="login-form__ref register-ref">
                            <Link href={routes.registerPage}>Зарегистрироваться</Link>
                        </Box>
                    </Grid>
                </Grid>
            </form>
            {!isResponseOK && <ServerError serverError={serverError} />}
        </Box>
    );
};

export default LoginForm;
