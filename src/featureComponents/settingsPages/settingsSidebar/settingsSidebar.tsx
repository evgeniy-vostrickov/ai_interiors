'use client';
import React, { useState } from 'react';
import './settingsSidebar.scss';
import { Typography } from '@mui/material';
import { TTabInfo } from '@/src/uiComponents/sidebarMenu/tSidebarMenu';
import { routes } from '@/src/const/listRoutes';
import SidebarMenu from '@/src/uiComponents/sidebarMenu/sidebarMenu';
import Link from 'next/link';

enum SettingsAbbr {
    styles = 'styles',
    objects = 'objects',
    youTrack = 'youTrack',
    users = 'users',
}

const SettingsSidebar: React.FC = () => {
    const [activeTab, setActiveTab] = useState(SettingsAbbr.styles);

    const onChangeTab = (abbreviation: SettingsAbbr) => {
        setActiveTab(abbreviation);
    };

    const settingsNavbarTabs = (): Array<TTabInfo<SettingsAbbr>> => {
        return [
            {
                name: 'Стиль',
                abbr: SettingsAbbr.styles,
                isEnabled: true,
                href: routes.stylesSettingsPage,
            },
            {
                name: 'Объект',
                abbr: SettingsAbbr.objects,
                isEnabled: true,
                href: routes.objectSettingsPage,
            },
            {
                name: 'YouTrack',
                abbr: SettingsAbbr.youTrack,
                isEnabled: true,
                href: routes.youtrackSettingsPage,
            },
            {
                name: 'Пользователи',
                abbr: SettingsAbbr.users,
                isEnabled: true,
                href: routes.usersSettingsPage,
            },
        ];
    };

    const menuItemNode = (tab: TTabInfo<SettingsAbbr>): React.ReactNode => {
        return (
            <Link href={tab.href!} className="settings-slider__item">
                <Typography variant="h3">{tab.name}</Typography>
            </Link>
        );
    };

    return (
        <SidebarMenu<SettingsAbbr>
            activeTab={activeTab}
            options={settingsNavbarTabs}
            onChangeTab={onChangeTab}
            menuItemNode={menuItemNode}
            sidebarClassName="settings-slider"
        />
    );
};

export default SettingsSidebar;
