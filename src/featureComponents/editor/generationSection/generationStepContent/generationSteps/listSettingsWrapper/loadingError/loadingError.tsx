import React from 'react';
import { Box, Typography } from '@mui/material';

const LoadingError: React.FC<{ errorGettingItems: string }> = ({ errorGettingItems }) => {
    return (
        <Box className="generation-settings__error">
            <Typography>{errorGettingItems}</Typography>
        </Box>
    );
};

export default LoadingError;
