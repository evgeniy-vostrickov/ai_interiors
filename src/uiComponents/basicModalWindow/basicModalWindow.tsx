import React from 'react';
import './basicModalWindow.scss';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Backdrop from '@mui/material/Backdrop';
import { ReactComponent as Cross } from '@/public/img/general/cross.svg';
import classNames from 'classnames';

type TBasicModalWindow = {
    children: React.ReactElement;
    isOpen: boolean;
    handleClose: () => void;
    crossColor?: 'white' | 'black';
    modalWindowClassName?: string;
};

const BasicModalWindow: React.FC<TBasicModalWindow> = ({ children, isOpen, handleClose, crossColor = 'black', modalWindowClassName }) => {
    return (
        <Modal
            className="modal-window"
            open={isOpen}
            onClose={handleClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
                backdrop: {
                    timeout: 500,
                },
            }}
        >
            <Fade in={isOpen}>
                <Box className={classNames('modal-window__wrapper', modalWindowClassName)}>
                    {children}
                    <Box className="modal-window__cross" onClick={handleClose}>
                        <Cross className={`fill-${crossColor}`} />
                    </Box>
                </Box>
            </Fade>
        </Modal>
    );
};

export default BasicModalWindow;
