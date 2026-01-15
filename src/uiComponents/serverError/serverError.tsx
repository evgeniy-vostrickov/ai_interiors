import React from 'react';
import './serverError.scss';
import { Box, Typography } from '@mui/material';

const ServerError: React.FC<{ serverError: string }> = ({ serverError }) => {
    return (
        <Box className="server-error">
            <Typography variant="h3">{serverError}</Typography>
        </Box>
    );
};

export default ServerError;
