'use client';
import React from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import { useToken } from '@/src/hooks/useToken';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Box, Typography } from '@mui/material';
import { routes } from '@/src/const/listRoutes';

type TAuthUserRef = {
    deleteTokenInCookieStorage: () => void;
};

const AuthUserRef: React.FC<TAuthUserRef> = ({ deleteTokenInCookieStorage }) => {
    const { isAuth } = useAuth();
    const { onChangeToken } = useToken();
    const router = useRouter();

    const onClickEventHandler = () => {
        onChangeToken(null);
        deleteTokenInCookieStorage();
        router.push(routes.mainPage);
    };

    if (isAuth)
        return (
            <Box className="page-header__item" onClick={onClickEventHandler}>
                <Typography variant="h3" lineHeight="40px">
                    Выйти
                </Typography>
            </Box>
        );
    else
        return (
            <Link href={routes.loginPage} className="page-header__item">
                <Typography variant="h3" lineHeight="40px">
                    Войти
                </Typography>
            </Link>
        );
};

export default AuthUserRef;
