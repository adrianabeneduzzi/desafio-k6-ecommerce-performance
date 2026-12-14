export const BASE_URL = (__ENV.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');

export const USER_EMAIL = __ENV.K6_USER_EMAIL || 'admin@ecommerce.local';
export const USER_PASSWORD = __ENV.K6_USER_PASSWORD || '123456';

export const THINK_TIME = Number(__ENV.THINK_TIME || 1);
