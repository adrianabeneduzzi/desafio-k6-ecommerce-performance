import { Counter, Rate, Trend } from 'k6/metrics';

export const productsResponseTime = new Trend('products_response_time', true);
export const searchResponseTime = new Trend('search_response_time', true);
export const ordersResponseTime = new Trend('orders_response_time', true);

export const applicationErrors = new Counter('application_errors');
export const applicationErrorRate = new Rate('application_error_rate');
export const successfulBusinessRequests = new Counter('successful_business_requests');
