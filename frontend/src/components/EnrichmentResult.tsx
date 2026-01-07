import type { EnrichResponse } from '../types/enrichment';
import './EnrichmentResult.css';

interface EnrichmentResultProps {
    result: EnrichResponse | null;
}

export default function EnrichmentResult({ result }: EnrichmentResultProps) {
    if (!result) {
        return null;
    }

    return (
        <div className="enrichment-result-container">
            <h2>Enrichment Result</h2>

            <div className="result-section">
                <h3>Product Code</h3>
                <p className="product-code">{result.product_code}</p>
            </div>

            <div className="result-section">
                <h3>Short Title</h3>
                <p>{result.short_title}</p>
            </div>

            <div className="result-section">
                <h3>Short Description</h3>
                <p>{result.short_description}</p>
            </div>

            <div className="result-section">
                <h3>Long Description</h3>
                <p className="long-description">{result.long_description}</p>
            </div>

            <div className="result-section">
                <h3>Category</h3>
                <span className="badge badge-primary">{result.category}</span>
            </div>

            <div className="result-section">
                <h3>Sub Categories</h3>
                <div className="badge-container">
                    {result.sub_categories.map((sub, index) => (
                        <span key={index} className="badge badge-secondary">{sub}</span>
                    ))}
                </div>
            </div>

            <div className="result-section">
                <h3>SEO Tags</h3>
                <div className="badge-container">
                    {result.seo_tags.map((tag, index) => (
                        <span key={index} className="badge badge-tag">{tag}</span>
                    ))}
                </div>
            </div>

            <div className="result-footer">
                <p className="success-message">✓ Product enriched and saved to Excel successfully!</p>
            </div>
        </div>
    );
}
