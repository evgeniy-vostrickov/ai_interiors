'use server';
import React from 'react';
import './header.scss';
import Link from 'next/link';
import Image from 'next/image';
import HeaderSelect from './headerSelect/HeaderSelect';
import WriteToUs from './writeToUs/writeToUs';
import { routes } from '@/src/const/listRoutes';
import AuthUserRef from './authUserRef/authUserRef';
import { cookies } from 'next/headers';

const Header: React.FC = () => {
    const deleteTokenInCookieStorage = () => {
        'use server';
        cookies().delete('token');
    };
    return (
        <header className="page-header">
            <div>
                <Link href={routes.mainPage}>
                    <Image src="/img/general/header-logo.png" alt="Logo" width={285} height={46} />
                </Link>
            </div>
            <nav className="page-header__navigate">
                <WriteToUs />
                <AuthUserRef deleteTokenInCookieStorage={deleteTokenInCookieStorage} />
                <HeaderSelect />
            </nav>
        </header>
    );
};

export default Header;
