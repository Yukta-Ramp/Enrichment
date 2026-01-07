import { useState } from 'react';
import type { EnrichResponse } from '../types/enrichment';
import './EnrichmentForm.css';

interface EnrichmentFormProps {
    onEnrich: (productCode: string, productDescription: string) => Promise<void>;
    loading: boolean;
}

export default function EnrichmentForm({ onEnrich, loading }: EnrichmentFormProps) {
    const [productCode, setProductCode] = useState('');
    const [productDescription, setProductDescription] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!productCode.trim() || !productDescription.trim()) {
            alert('Please fill in both fields');
            return;
        }

        await onEnrich(productCode, productDescription);
    };

    const handleClear = () => {
        setProductCode('');
        setProductDescription('');
    };

    return (
        <div className="enrichment-form-container">
            <h2>Product Enrichment</h2>
            <form onSubmit={handleSubmit} className="enrichment-form">
                <div className="form-group">
                    <label htmlFor="productCode">Product Code</label>
                    <input
                        id="productCode"
                        type="text"
                        value={productCode}
                        onChange={(e) => setProductCode(e.target.value)}
                        placeholder="e.g., ABC123"
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="productDescription">Product Description</label>
                    <textarea
                        id="productDescription"
                        value={productDescription}
                        onChange={(e) => setProductDescription(e.target.value)}
                        placeholder="Enter product description..."
                        rows={4}
                        disabled={loading}
                        required
                    />
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? 'Enriching...' : 'Enrich Product'}
                    </button>
                    <button type="button" className="btn-secondary" onClick={handleClear} disabled={loading}>
                        Clear
                    </button>
                </div>
            </form>
        </div>
    );
}
