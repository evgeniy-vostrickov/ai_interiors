import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type TQueryParams = {
    name: string;
    value: string;
};

type IUseSearchParamsState = {
    getQueryString: (name: string) => string | null;
    setQueryString: (queryParams: Array<TQueryParams>, currentUrl?: string) => string;
    changeCurrentRoute: (params: string) => void;
};

export function useSearchParamsState(): IUseSearchParamsState {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();

    const getQueryString = useCallback(
        (name: string) => {
            return searchParams.get(name);
        },
        [searchParams],
    );

    const setQueryString = useCallback(
        (queryParams: Array<TQueryParams>, currentUrl?: string) => {
            const params = new URLSearchParams(searchParams.toString());
            queryParams.forEach((param) => {
                if (param.value) {
                    params.set(param.name, param.value);
                } else {
                    params.delete(param.name);
                }
            });
            if (currentUrl) {
                return `${currentUrl}?${params.toString()}`;
            } else {
                return params.toString();
            }
        },
        [searchParams],
    );

    const changeCurrentRoute = (params: string) => {
        router.push(`${pathname}?${params.toString()}`);
    };

    return { getQueryString, setQueryString, changeCurrentRoute };
}
