'use client';
import { useContext } from 'react';
import { AuthContext } from '@/app/_authProvider/authContext';

export const useToken = () => {
    const { accessToken, onChangeToken } = useContext(AuthContext);
    return { token: accessToken, onChangeToken };
};
