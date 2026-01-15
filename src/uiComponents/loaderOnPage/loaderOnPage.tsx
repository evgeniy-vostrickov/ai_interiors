import React from 'react';
import './loaderOnPage.scss';
import { Box, CircularProgress } from '@mui/material';

const LoaderOnPage: React.FC = () => {
    return (
        <Box className="page-loader">
            <CircularProgress color="primary" />
        </Box>
    );
};

export default LoaderOnPage;
