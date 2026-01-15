import React from 'react';
import './confirmWindow.scss';
import BasicModalWindow from '../basicModalWindow/basicModalWindow';
import FormButton from '../formButton/formButton';
import { Box, Stack, Typography } from '@mui/material';

type TConfirmWindow = {
    isOpen: boolean;
    confirmText: string;
    handleClose: () => void;
    confirmAction: () => void;
    confirmNameButton?: 'Да' | 'Удалить';
};

const ConfirmWindow: React.FC<TConfirmWindow> = ({ isOpen, confirmText, handleClose, confirmAction, confirmNameButton = 'Да' }) => {
    return (
        <BasicModalWindow isOpen={isOpen} handleClose={handleClose} crossColor="white" modalWindowClassName="confirm-window__container">
            <Box className="confirm-window">
                <Typography variant="h4" className="confirm-window__text-window">
                    {confirmText}
                </Typography>
                <Stack alignItems={'center'}>
                    <Stack direction={'row'} className="confirm-window__buttons-container">
                        <FormButton buttonText={confirmNameButton} buttonColor="secondary" onClickButton={confirmAction} />
                        <FormButton buttonText="Отмена" buttonColor="info" onClickButton={handleClose} />
                    </Stack>
                </Stack>
            </Box>
        </BasicModalWindow>
    );
};

export default ConfirmWindow;
