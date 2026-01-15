'use client';
import React, { useState } from 'react';
import { useLocalStorage } from '@/src/hooks/useLocalStorage';
import { AuthContext } from './authContext';

type TAuthProvider = {
    children: React.ReactNode;
};

const AuthProvider: React.FC<TAuthProvider> = ({ children }) => {
    const [tokenStorage, setValueTokenStorage] = useLocalStorage<string | null>('accessToken', null);
    const [token, setToken] = useState<string | null>(tokenStorage);
    const onChangeToken = (newToken: string | null) => {
        setToken(newToken);
        setValueTokenStorage(newToken);
    };
    const contextValue = {
        accessToken: token,
        onChangeToken,
    };

    return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
