import React from 'react';
import './page.scss';
import { Box, Container } from '@mui/material';
import MyImages from '@/src/featureComponents/myImages/myImages';

const Page = () => {
    return (
        <Container className="images-page">
            <Box className="list-images__container">
                <MyImages />
            </Box>
        </Container>
    );
};

export default Page;
