'use server';
import React from 'react';
import './page.scss';
import { Container, Typography } from '@mui/material';
import LoginForm from '@/src/featureComponents/auth/loginForm/loginForm';
import { cookies } from 'next/headers';

const Login = () => {
    const setTokenInCookieStorage = (token: string) => {
        'use server';
        cookies().set('token', token, { maxAge: 3600 * 24 });
    };
    return (
        <Container className="login-page">
            <Typography className="login-page__title" variant="h1">
                Вход
            </Typography>
            <LoginForm setTokenInCookieStorage={setTokenInCookieStorage} />
        </Container>
    );
};

export default Login;
