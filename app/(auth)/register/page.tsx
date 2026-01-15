import React from 'react';
import './page.scss';
import RegistrationForm from '@/src/featureComponents/auth/registrationForm/registrationForm';
import { Container, Typography } from '@mui/material';

const Register = () => {
    return (
        <Container className="registration-page">
            <Typography className="registration-page__title" variant="h1">
                Регистрация
            </Typography>
            <RegistrationForm />
        </Container>
    );
};

export default Register;
