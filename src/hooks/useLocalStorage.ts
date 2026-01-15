'use client';
import { useState } from 'react';

export const useLocalStorage = <T>(key: string, initialValue: T) => {
    const [state, setState] = useState(() => {
        if (typeof localStorage !== 'undefined') {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : initialValue;
        } else {
            return initialValue;
        }
    });

    const setValue = (value: T) => {
        localStorage.setItem(key, JSON.stringify(value));
        setState(value);
    };

    return [state, setValue];
};
