/**
 * TypeScript interfaces for product enrichment.
 */

export interface EnrichRequest {
    product_code: string;
    product_description: string;
}

export interface EnrichResponse {
    product_code: string;
    short_title: string;
    short_description: string;
    long_description: string;
    seo_tags: string[];
    category: string;
    sub_categories: string[];
}

export interface ErrorResponse {
    error: string;
    detail?: string;
}
