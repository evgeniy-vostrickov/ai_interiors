'use client';
import React from 'react';
import '../listPages.scss';
import { Box, Stack } from '@mui/material';
import FormButton from '@/src/uiComponents/formButton/formButton';

const YouTrackConnection = () => {
    return (
        <Box className="settings-page__main-content">
            <div>YouTrackConnection</div>
            <Stack justifyContent="left">
                <Stack direction="row" gap="20px">
                    <FormButton buttonColor="secondary" buttonText="Тест подключения" fullWidth={false} buttonClassName="settings-page__connection-button" />
                    <FormButton buttonColor="secondary" buttonText="Сохранить" fullWidth={false} buttonClassName="settings-page__control-button" />
                    <FormButton buttonColor="info" buttonText="Отмена" fullWidth={false} buttonClassName="settings-page__control-button" />
                </Stack>
            </Stack>
        </Box>
    );
};

export default YouTrackConnection;
