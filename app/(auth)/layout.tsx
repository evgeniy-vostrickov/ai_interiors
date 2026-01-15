import React from 'react';
import './layout.scss';

const AuthLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return <section className="auth-pages">{children}</section>;
};

export default AuthLayout;
