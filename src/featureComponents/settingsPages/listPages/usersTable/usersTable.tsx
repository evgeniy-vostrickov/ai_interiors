'use client';
import React from 'react';
import '../listPages.scss';
import { Box, Stack } from '@mui/material';

const UsersTable = () => {
    return (
        <Box className="settings-page__main-content">
            <div>UsersTable</div>
            <Stack justifyContent="center">
                <Box>Pagination</Box>
            </Stack>
        </Box>
    );
};

export default UsersTable;
