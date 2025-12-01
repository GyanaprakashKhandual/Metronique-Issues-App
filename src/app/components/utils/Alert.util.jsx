'use client';

import { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { AlertContext } from '../../scripts/Alert.context';

const getAlertStyles = (type) => {
    const styles = {
        success: {
            bg: 'bg-gradient-to-r from-green-50 to-emerald-50',
            border: 'border-green-200',
            text: 'text-green-900',
            title: 'text-green-800 font-semibold',
            bar: 'bg-green-500',
            icon: 'text-green-500',
        },
        error: {
            bg: 'bg-gradient-to-r from-red-50 to-rose-50',
            border: 'border-red-200',
            text: 'text-red-900',
            title: 'text-red-800 font-semibold',
            bar: 'bg-red-500',
            icon: 'text-red-500',
        },
        warning: {
            bg: 'bg-gradient-to-r from-amber-50 to-orange-50',
            border: 'border-amber-200',
            text: 'text-amber-900',
            title: 'text-amber-800 font-semibold',
            bar: 'bg-amber-500',
            icon: 'text-amber-500',
        },
        info: {
            bg: 'bg-gradient-to-r from-blue-50 to-cyan-50',
            border: 'border-blue-200',
            text: 'text-blue-900',
            title: 'text-blue-800 font-semibold',
            bar: 'bg-blue-500',
            icon: 'text-blue-500',
        },
    };

    return styles[type] || styles.info;
};

export const AlertItem = ({ alert, onClose }) => {
    const styles = getAlertStyles(alert.type);

    const handleClose = () => {
        console.log(`[AlertItem] Closing alert ID: ${alert.id}`);
        onClose(alert.id);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: -20, x: 0 }}
            animate={{ opacity: alert.isVisible ? 1 : 0, y: alert.isVisible ? 0 : -20 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="mb-3 last:mb-0"
        >
            <div
                className={`relative w-full max-w-md rounded-lg border ${styles.border} ${styles.bg} shadow-lg overflow-hidden`}
            >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${styles.bar}`} />

                <div className="relative p-4 flex items-start gap-3">
                    <div className={`shrink-0 ${styles.icon}`}>
                        {alert.type === 'success' && (
                            <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
                                <div className="w-2 h-2 bg-current rounded-full" />
                            </div>
                        )}
                        {alert.type === 'error' && (
                            <div className="w-5 h-5 rounded-full flex items-center justify-center">
                                <div className="text-lg leading-none">!</div>
                            </div>
                        )}
                        {alert.type === 'warning' && (
                            <div className="w-5 h-5 rounded-full flex items-center justify-center">
                                <div className="text-lg leading-none">⚠</div>
                            </div>
                        )}
                        {alert.type === 'info' && (
                            <div className="w-5 h-5 rounded-full flex items-center justify-center">
                                <div className="text-sm leading-none">i</div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 pt-0.5">
                        {alert.title && (
                            <h3 className={styles.title}>{alert.title}</h3>
                        )}
                        <p className={`text-sm ${styles.text} ${alert.title ? 'mt-1' : ''}`}>
                            {alert.message}
                        </p>
                    </div>

                    <button
                        onClick={handleClose}
                        className="shrink-0 p-1 hover:bg-white hover:bg-opacity-50 rounded-md transition-colors duration-200"
                        aria-label="Close alert"
                    >
                        <X size={18} className={styles.icon} />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export const AlertContainer = () => {
    const context = useContext(AlertContext);

    if (!context) {
        console.error('[AlertContainer] Component must be used within AlertProvider');
        return null;
    }

    const { alerts, removeAlert } = context;

    console.log(`[AlertContainer] Rendering ${alerts.filter(a => a.isVisible).length} visible alerts`);

    return (
        <div className="fixed top-6 right-6 z-50 pointer-events-auto">
            <motion.div
                layout
                className="flex flex-col gap-2"
            >
                {alerts.map((alert) => (
                    <AlertItem
                        key={alert.id}
                        alert={alert}
                        onClose={removeAlert}
                    />
                ))}
            </motion.div>
        </div>
    );
};