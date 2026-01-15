import { useRouter } from 'next/navigation';
import { routes } from '../const/listRoutes';
import { useToken } from './useToken';

type TMethods = 'POST' | 'GET' | 'PUT' | 'DELETE';
export const useFetch = () => {
    const { token } = useToken();
    const router = useRouter();
    const fetchData = async (url: string, method: TMethods, headers: HeadersInit, data: BodyInit | null = null) => {
        const response = await fetch(url, {
            method,
            headers: {
                Authorization: `Bearer ${token}`,
                ...headers,
            },
            body: data,
        });
        if (response.status === 401) {
            router.push(routes.loginPage);
        }
        return response;
    };
    return fetchData;
};
