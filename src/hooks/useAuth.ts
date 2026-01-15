'use client';
import { useEffect, useState } from 'react';
import { decodeJwtToken, TJwtUserRole } from '../helpers/decodeJwtToken';
import { useToken } from './useToken';

export type TUserRole = TJwtUserRole | 'Unauth';

export const useAuth = () => {
    const { token } = useToken();
    const [isAuth, setIsAuth] = useState(false);
    const [userRole, setUserRole] = useState<TUserRole>('Unauth');
    const [userEmail, setUserEmail] = useState<string | null>(null);

    useEffect(() => {
        if (token) {
            setIsAuth(true);
            const { email, role } = decodeJwtToken(token);
            setUserRole(role);
            setUserEmail(email);
        } else {
            setIsAuth(false);
            setUserRole('Unauth');
            setUserEmail(null);
        }
    }, [token]);

    return { isAuth, userRole, userEmail };
};
