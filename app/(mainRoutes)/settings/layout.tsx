'use client';
import React from 'react';
import './layout.scss';
import SettingsSidebar from '@/src/featureComponents/settingsPages/settingsSidebar/settingsSidebar';

const SettingsLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <div className="settings-page">
            <SettingsSidebar />
            <section className="settings-page__wrapper">{children}</section>
        </div>
    );
};

export default SettingsLayout;
