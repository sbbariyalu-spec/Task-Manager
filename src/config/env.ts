// Environment configuration with sensible defaults
// In V2, these will come from .env files via import.meta.env

export const env = {
    API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
    APP_NAME: import.meta.env.VITE_APP_NAME || 'TaskFlow',
    STORAGE_PREFIX: 'taskflow_',
    TOKEN_KEY: 'taskflow_token',
    USER_KEY: 'taskflow_user',
    STATE_KEY: 'trello-lite-state',
    SCHEMA_VERSION: 1,
} as const;
