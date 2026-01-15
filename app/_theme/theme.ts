'use client';
import { createTheme } from '@mui/material/styles';
import { Inter } from 'next/font/google';
import { ButtonPropsColorOverrides } from '@mui/material/Button';
import { OverridableStringUnion } from '@mui/types';

const inter = Inter({
    weight: ['300', '400', '500', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const theme = createTheme({
    palette: {
        primary: {
            main: '#292929',
        },
        secondary: {
            main: '#40B4BF',
            contrastText: '#FFFFFF',
        },
        info: {
            main: '#ffffff',
            contrastText: '#323232',
        },
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 960,
            lg: 1200,
            xl: 1536,
        },
    },
    typography: {
        fontFamily: inter.style.fontFamily,
        body2: {
            fontSize: '12px',
        },
        h1: {
            fontSize: '32px',
            fontWeight: '400',
        },
        h2: {
            fontSize: '20px',
            lineHeight: '1.5',
            fontWeight: '300',
        },
        h3: {
            fontSize: '14px',
            lineHeight: '1.3',
        },
        h4: {
            fontSize: '16px',
            fontWeight: '600',
            lineHeight: '1',
        },
    },
    components: {
        MuiContainer: {
            styleOverrides: {
                root: {
                    '@media (min-width: 600px)': {
                        paddingLeft: '20px',
                        paddingRight: '20px',
                    },
                    '@media (min-width: 1200px)': {
                        paddingLeft: 0,
                        paddingRight: 0,
                    },
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    fontSize: '16px',
                    fontWeight: '400',
                    borderRadius: 0,
                    height: '48px',
                    '&.Mui-disabled': {
                        '&.MuiButton-colorSecondary': {
                            backgroundColor: '#E1E1E1',
                            color: '#878787',
                        },
                    },
                },
            },
        },
        MuiFormControl: {
            defaultProps: {
                fullWidth: true,
            },
        },
        MuiInputLabel: {
            styleOverrides: {
                root: {
                    fontSize: '12px',
                    fontWeight: '300',
                    transform: 'none',
                    position: 'relative',
                    height: '20px',
                },
            },
        },
        MuiFormHelperText: {
            styleOverrides: {
                root: {
                    color: '#ff3d00',
                    fontSize: '12px',
                    fontWeight: '200',
                    margin: 0,
                    height: '20px',
                    '&.Mui-disabled': {
                        color: '#ff3d00',
                    },
                },
            },
        },
    },
});

export type ButtonPaletteType = OverridableStringUnion<
    'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success' | 'inherit',
    ButtonPropsColorOverrides
>;

export default theme;
