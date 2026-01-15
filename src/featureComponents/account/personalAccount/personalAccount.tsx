'use client';
import React from 'react';
import './personalAccount.scss';
import { Box } from '@mui/material';
import PasswordReplacementForm from '../../auth/passwordReplacementForm/passwordReplacementForm';

const PersonalAccount = () => {
    return (
        <Box className="personal-account__container">
            <PasswordReplacementForm />
        </Box>
    );
};

export default PersonalAccount;
