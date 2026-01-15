'use client';
import React from 'react';
import { styled } from '@mui/material/styles';
import Container, { ContainerProps } from '@mui/material/Container';

const NewContainer = styled(Container)<ContainerProps>(() => ({
    '@media (min-width: 600px)': {
        paddingLeft: '20px',
        paddingRight: '20px',
    },
    '@media (min-width: 1200px)': {
        maxWidth: '1138px',
    },
}));

type TCustomMuiContainer = {
    children: React.ReactNode;
    className?: string;
};

const CustomMuiContainer: React.FC<TCustomMuiContainer> = ({ className, children }) => {
    return <NewContainer className={className}>{children}</NewContainer>;
};

export default CustomMuiContainer;
