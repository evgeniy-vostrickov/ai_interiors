import React from 'react';
import './imageControl.scss';
import Box from '@mui/material/Box';

type TToolbarButton = {
    icon: React.ReactNode;
    onClickEventHandler: (event: React.MouseEvent<HTMLElement>) => void;
    isVisible: boolean;
};

type TImageControl = {
    wrapperWidth: string | number;
    wrapperHeight: string | number;
    toolbar: Array<Array<TToolbarButton>>;
    children: React.ReactNode;
};

const ImageControl: React.FC<TImageControl> = ({ wrapperWidth, wrapperHeight, toolbar, children }) => {
    return (
        <Box sx={{ position: 'relative', width: wrapperWidth, height: wrapperHeight }}>
            <Box className="control-buttons">
                {toolbar.map((rows, key) => {
                    return (
                        <Box key={key} className="control-buttons__row">
                            {rows.map((button, index) => {
                                if (button.isVisible) {
                                    return (
                                        <Box
                                            key={index}
                                            className="button-wrapper"
                                            onClick={(event: React.MouseEvent<HTMLElement>) => button.onClickEventHandler(event)}
                                        >
                                            {button.icon}
                                        </Box>
                                    );
                                }
                            })}
                        </Box>
                    );
                })}
            </Box>
            {children}
        </Box>
    );
};

export default ImageControl;
