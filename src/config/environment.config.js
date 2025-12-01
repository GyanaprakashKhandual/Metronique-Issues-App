const ENVIRONMENT = process.env.NEXT_PUBLIC_ENVIRONMENT;

const envConfig = {
    local: {
        API_BASE_URL: process.env.NEXT_PUBLIC_LOCAL_API_BASE_URL,
        APP_NAME: process.env.NEXT_PUBLIC_LOCAL_APP_NAME,
        DEBUG: process.env.NEXT_PUBLIC_LOCAL_DEBUG,
        LOG_LEVEL: process.env.NEXT_PUBLIC_LOCAL_LOG_LEVEL
    },
    staging: {
        API_BASE_URL: process.env.NEXT_PUBLIC_STAGING_API_BASE_URL,
        APP_NAME: process.env.NEXT_PUBLIC_STAGING_APP_NAME,
        DEBUG: process.env.NEXT_PUBLIC_STAGING_DEBUG,
        LOG_LEVEL: process.env.NEXT_PUBLIC_STAGING_LOG_LEVEL
    },
    production: {
        API_BASE_URL: process.env.NEXT_PUBLIC_PRODUCTION_API_BASE_URL,
        APP_NAME: process.env.NEXT_PUBLIC_PRODUCTION_APP_NAME,
        DEBUG: process.env.NEXT_PUBLIC_PRODUCTION_DEBUG,
        LOG_LEVEL: process.env.NEXT_PUBLIC_PRODUCTION_LOG_LEVEL
    }
};

const config = envConfig[ENVIRONMENT] || envConfig.local;

console.log(`[Config] Environment: ${ENVIRONMENT}`);
console.log(`[Config] API Base URL: ${config.API_BASE_URL}`);

export default config;