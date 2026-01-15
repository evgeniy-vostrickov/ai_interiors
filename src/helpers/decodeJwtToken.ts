import { jwtDecode } from 'jwt-decode';

export type TJwtUserRole = 'User' | 'Admin';
export type TTokenData = {
    email: string;
    exp: number;
    iat: number;
    nbf: number;
    role: TJwtUserRole;
    userid: string;
};

export const decodeJwtToken = (accessToken: string): TTokenData => jwtDecode(accessToken);
