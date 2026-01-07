/**
 * API service for product enrichment.
 */

import axios from 'axios';
import type { EnrichRequest, EnrichResponse } from '../types/enrichment';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const enrichProduct = async (
    productCode: string,
    productDescription: string
): Promise<EnrichResponse> => {
    const request: EnrichRequest = {
        product_code: productCode,
        product_description: productDescription,
    };

    const response = await apiClient.post<EnrichResponse>('/enrich', request);
    return response.data;
};

export const checkHealth = async (): Promise<{ status: string }> => {
    const response = await apiClient.get('/health');
    return response.data;
};
