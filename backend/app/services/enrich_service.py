"""
Product enrichment service using GPT-4o.
"""

import json
import logging
from openai import AzureOpenAI
from typing import Dict, Any

from app.core.config import config
from app.core.prompt import get_enrichment_prompt
from app.models.schemas import EnrichResponse

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class EnrichmentService:
    """Service for enriching products using GPT-4o."""
    
    def __init__(self):
        """Initialize Azure OpenAI client."""
        self.client = AzureOpenAI(
            azure_endpoint=config.AZURE_OPENAI_ENDPOINT,
            api_key=config.AZURE_OPENAI_API_KEY,
            api_version=config.AZURE_OPENAI_API_VERSION
        )
        self.model = config.ENRICHER_DEPLOYMENT
        self.temperature = config.OPENAI_TEMPERATURE
        self.system_prompt = get_enrichment_prompt()
    
    async def enrich_product(
        self, 
        product_code: str, 
        product_description: str
    ) -> Dict[str, Any]:
        """
        Enrich a product using GPT-4o.
        
        Args:
            product_code: Unique product identifier
            product_description: Raw product description
            
        Returns:
            Dict containing enriched product data
            
        Raises:
            ValueError: If enrichment fails or returns invalid JSON
        """
        try:
            logger.info(f"Enriching product: {product_code}")
            
            # Prepare user message
            user_message = f"""Product Code: {product_code}
Product Description: {product_description}

Please enrich this product following the guidelines."""
            
            # Call GPT-4o
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": self.system_prompt},
                    {"role": "user", "content": user_message}
                ],
                temperature=self.temperature,
                response_format={"type": "json_object"}
            )
            
            # Extract and parse response
            content = response.choices[0].message.content
            logger.info(f"Raw GPT-4o response: {content[:200]}...")
            
            # Parse JSON
            enriched_data = json.loads(content)
            
            # Validate response structure
            self._validate_enrichment(enriched_data)
            
            logger.info(f"Successfully enriched product: {product_code}")
            return enriched_data
            
        except json.JSONDecodeError as e:
            logger.error(f"Failed to parse JSON response: {e}")
            raise ValueError(f"Invalid JSON response from AI: {e}")
        
        except Exception as e:
            logger.error(f"Enrichment failed for {product_code}: {e}")
            raise ValueError(f"Enrichment failed: {e}")
    
    def _validate_enrichment(self, data: Dict[str, Any]) -> None:
        """
        Validate enrichment response has all required fields.
        
        Args:
            data: Enriched product data
            
        Raises:
            ValueError: If required fields are missing
        """
        required_fields = [
            "product_code",
            "short_title",
            "short_description",
            "long_description",
            "seo_tags",
            "category",
            "sub_categories"
        ]
        
        missing_fields = [field for field in required_fields if field not in data]
        
        if missing_fields:
            raise ValueError(f"Missing required fields: {', '.join(missing_fields)}")
        
        # Validate list fields
        if not isinstance(data.get("seo_tags"), list):
            raise ValueError("seo_tags must be a list")
        
        if not isinstance(data.get("sub_categories"), list):
            raise ValueError("sub_categories must be a list")
        
        # Validate list lengths
        if len(data.get("seo_tags", [])) < 5:
            logger.warning(f"seo_tags has fewer than 5 items: {len(data.get('seo_tags', []))}")
        
        if len(data.get("sub_categories", [])) < 2:
            logger.warning(f"sub_categories has fewer than 2 items: {len(data.get('sub_categories', []))}")

# Lazy initialization - create service only when needed
_enrichment_service_instance = None

def get_enrichment_service() -> EnrichmentService:
    """Get or create the enrichment service instance."""
    global _enrichment_service_instance
    if _enrichment_service_instance is None:
        _enrichment_service_instance = EnrichmentService()
    return _enrichment_service_instance
