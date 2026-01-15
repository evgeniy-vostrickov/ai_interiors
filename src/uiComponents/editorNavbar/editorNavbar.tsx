'use client';
import React from 'react';
import './editorNavbar.scss';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { routes, TListRoutes } from '@/src/const/listRoutes';
import { useAuth } from '@/src/hooks/useAuth';
import classNames from 'classnames';
import { usePathname } from 'next/navigation';
import { isCheckAccess } from '@/src/helpers/isCheckAccess';

const EditorNavbar: React.FC = () => {
    const pathname = usePathname();
    const { userRole } = useAuth();

    const isActiveLink = (currentLink: TListRoutes) => currentLink === pathname;
    const isActiveLinkStarting = (currentLink: string) => pathname.startsWith(currentLink);

    const getEditorNavbarItems = () => [
        {
            text: 'Редактор',
            href: routes.editorPage,
            isVisible: isCheckAccess(routes.editorPage, userRole),
            isActive: isActiveLink(routes.editorPage),
        },
        {
            text: 'Мои изображения',
            href: routes.albumPage,
            isVisible: isCheckAccess(routes.albumPage, userRole),
            isActive: isActiveLink(routes.albumPage),
        },
        {
            text: 'Личный кабинет',
            href: routes.accountPage,
            isVisible: isCheckAccess(routes.accountPage, userRole),
            isActive: isActiveLink(routes.accountPage),
        },
        {
            text: 'Настройки',
            href: routes.stylesSettingsPage,
            isVisible: isCheckAccess(routes.stylesSettingsPage, userRole),
            isActive: isActiveLinkStarting('/settings/'),
        },
    ];

    return (
        <nav className="editor-navigate">
            {getEditorNavbarItems().map((item) => {
                if (item.isVisible) {
                    return (
                        <Link key={item.text} href={item.href} className={classNames({ 'active-link': item.isActive })}>
                            <Typography variant="h3" lineHeight="40px">
                                {item.text}
                            </Typography>
                        </Link>
                    );
                }
            })}
        </nav>
    );
};

export default EditorNavbar;
