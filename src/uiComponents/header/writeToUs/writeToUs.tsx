'use client';
import React, { useState } from 'react';
import './writeToUs.scss';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import BasicModalWindow from '../../basicModalWindow/basicModalWindow';
import FeedbackSection from '@/src/featureComponents/mainPage/feedbackSection/feedbackSection';

const WriteToUs = () => {
    const [isOpen, setIsOpen] = useState(false);
    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    return (
        <>
            <Box onClick={handleOpen} className="page-header__item">
                <Typography variant="h3" lineHeight="40px">
                    Написать нам
                </Typography>
            </Box>
            <BasicModalWindow isOpen={isOpen} handleClose={handleClose} crossColor="white" modalWindowClassName="modal-window-sizes">
                <FeedbackSection />
            </BasicModalWindow>
        </>
    );
};

export default WriteToUs;
