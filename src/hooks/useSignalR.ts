import { useEffect, useRef } from 'react';
import * as signalR from '@microsoft/signalr';

export const useSignalR = <T>(connectionUrl: string, receivingMethodName: string, onHandlerCalledMethod: (args: T) => void) => {
    const signalrConnectionRef = useRef<signalR.HubConnection | null>(null);
    useEffect(() => {
        async function connectWithServer() {
            try {
                const signalrClient = new signalR.HubConnectionBuilder().withUrl(connectionUrl).withAutomaticReconnect().build();
                await signalrClient.start();
                signalrClient.on(receivingMethodName, onHandlerCalledMethod);
                signalrConnectionRef.current = signalrClient;
            } catch (error) {
                console.log('Error connected signalR');
            }
        }
        if (!signalrConnectionRef.current) connectWithServer();

        return () => {
            if (signalrConnectionRef.current) {
                signalrConnectionRef.current.off(receivingMethodName);
                signalrConnectionRef.current?.stop();
            }
        };
    }, []);

    return { signalrConnectionRef };
};
