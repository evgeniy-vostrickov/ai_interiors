'use client';
import React from 'react';
import './layout.scss';
import EditorNavbar from '@/src/uiComponents/editorNavbar/editorNavbar';
import { useAuth } from '@/src/hooks/useAuth';

const MainRoutesLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    const { isAuth } = useAuth();
    return (
        <div className="main-routes">
            {isAuth && <EditorNavbar />}
            {children}
        </div>
    );
};

export default MainRoutesLayout;
