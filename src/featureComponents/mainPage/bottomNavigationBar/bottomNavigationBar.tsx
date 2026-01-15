'use client';
import React from 'react';
import { useAuth } from '@/src/hooks/useAuth';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import './bottomNavigationBar.scss';
import { routes } from '@/src/const/listRoutes';
import { isCheckAccess } from '@/src/helpers/isCheckAccess';

const BottomNavigationBar: React.FC = () => {
    const { userRole } = useAuth();
    const getNavigationBarLinks = () => {
        return [
            {
                name: 'Редактор',
                href: routes.editorPage,
                isVisible: isCheckAccess(routes.editorPage, userRole),
            },
            {
                name: 'Мои изображения',
                href: routes.albumPage,
                isVisible: isCheckAccess(routes.albumPage, userRole),
            },
            {
                name: 'Личный кабинет',
                href: routes.accountPage,
                isVisible: isCheckAccess(routes.accountPage, userRole),
            },
        ];
    };
    return (
        <Stack className="bottom-navigationbar" direction="row" justifyContent="center" alignItems="center" spacing={10}>
            {getNavigationBarLinks().map(({ href, name, isVisible }) => {
                if (isVisible) {
                    return (
                        <Link key={href} href={href}>
                            <Typography variant="h3">{name}</Typography>
                        </Link>
                    );
                }
            })}
        </Stack>
    );
};

export default BottomNavigationBar;
