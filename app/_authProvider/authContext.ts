import { createContext } from 'react';

type TAuthContext = {
    accessToken: string | null;
    onChangeToken: (newToken: string | null) => void;
};
export const AuthContext = createContext<TAuthContext>({ accessToken: null, onChangeToken: () => {} });
