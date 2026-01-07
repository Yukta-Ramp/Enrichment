import { useState } from 'react';
import EnrichmentForm from './components/EnrichmentForm';
import EnrichmentResult from './components/EnrichmentResult';
import { enrichProduct } from './services/api';
import type { EnrichResponse } from './types/enrichment';
import './App.css';

function App() {
  const [result, setResult] = useState<EnrichResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEnrich = async (productCode: string, productDescription: string) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const enrichedData = await enrichProduct(productCode, productDescription);
      setResult(enrichedData);
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || err.message || 'Failed to enrich product';
      setError(errorMessage);
      console.error('Enrichment error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Product Enrichment System</h1>
        <p>AI-powered product enrichment using GPT-4o</p>
      </header>

      <main className="app-main">
        <EnrichmentForm onEnrich={handleEnrich} loading={loading} />

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}

        <EnrichmentResult result={result} />
      </main>

      <footer className="app-footer">
        <p>Product Enrichment V2 © 2026</p>
      </footer>
    </div>
  );
}

export default App;
