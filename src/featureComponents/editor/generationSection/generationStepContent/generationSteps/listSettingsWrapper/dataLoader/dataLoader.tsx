import { Box, CircularProgress } from '@mui/material';
import React from 'react';

const DataLoader = () => {
    return (
        <Box className="generation-settings__loader-wrapper">
            <CircularProgress color="info" />
        </Box>
    );
};

export default DataLoader;
