/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { createContext, useContext, useState, useCallback } from 'react';

export const AlertContext = createContext();

export const AlertProvider = ({ children }) => {
    const [alerts, setAlerts] = useState([]);

    const addAlert = useCallback((config) => {
        const {
            type = 'info',
            message = '',
            title = '',
            duration = 7000,
            id = Date.now(),
        } = config;

        console.log(`[AlertContext] Adding alert - Type: ${type}, Message: ${message}, Duration: ${duration}ms`);

        const newAlert = {
            id,
            type,
            message,
            title,
            duration,
            isVisible: true,
        };

        setAlerts((prev) => [...prev, newAlert]);

        if (duration > 0) {
            const timeout = setTimeout(() => {
                console.log(`[AlertContext] Auto-closing alert with ID: ${id}`);
                removeAlert(id);
            }, duration);

            return () => clearTimeout(timeout);
        }

        return () => { };
    }, []);

    const removeAlert = useCallback((id) => {
        console.log(`[AlertContext] Removing alert with ID: ${id}`);
        setAlerts((prev) =>
            prev.map((alert) =>
                alert.id === id ? { ...alert, isVisible: false } : alert
            )
        );

        setTimeout(() => {
            setAlerts((prev) => prev.filter((alert) => alert.id !== id));
        }, 600);
    }, []);

    const value = {
        alerts,
        addAlert,
        removeAlert,
    };

    return (
        <AlertContext.Provider value={value}>{children}</AlertContext.Provider>
    );
};

export const useAlert = () => {
    const context = useContext(AlertContext);

    if (!context) {
        console.error('[useAlert] Hook must be used within AlertProvider');
        throw new Error('useAlert must be used within AlertProvider');
    }

    const { addAlert } = context;

    return useCallback(
        ({ type = 'info', message = '', title = '', duration = 7000 }) => {
            console.log(`[useAlert] Triggered - Type: ${type}, Title: ${title}`);
            addAlert({
                type,
                message,
                title,
                duration,
                id: Date.now() + Math.random(),
            });
        },
        [addAlert]
    );
};