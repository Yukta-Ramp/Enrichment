"""
API endpoint for product enrichment.
"""

import logging
from fastapi import APIRouter, HTTPException

from app.models.schemas import EnrichRequest, EnrichResponse, ErrorResponse
from app.services.enrich_service import get_enrichment_service
from app.services.excel_service import excel_service

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

router = APIRouter()


@router.post(
    "/enrich",
    response_model=EnrichResponse,
    responses={
        400: {"model": ErrorResponse},
        500: {"model": ErrorResponse}
    },
    summary="Enrich Product",
    description="Enrich a product with AI-generated content and save to Excel"
)
async def enrich_product(request: EnrichRequest):
    """
    Enrich a product using GPT-4o and save the result to Excel.
    
    Args:
        request: EnrichRequest containing product_code and product_description
        
    Returns:
        EnrichResponse: Enriched product data
        
    Raises:
        HTTPException: If enrichment or Excel save fails
    """
    try:
        logger.info(f"Received enrichment request for product: {request.product_code}")
        
        # Validate input
        if not request.product_code.strip():
            raise HTTPException(
                status_code=400,
                detail="product_code cannot be empty"
            )
        
        if not request.product_description.strip():
            raise HTTPException(
                status_code=400,
                detail="product_description cannot be empty"
            )
        
        # Enrich product using GPT-4o
        enrichment_service = get_enrichment_service()
        enriched_data = await enrichment_service.enrich_product(
            product_code=request.product_code,
            product_description=request.product_description
        )
        
        # Save to Excel
        excel_service.save_enrichment(enriched_data)
        
        # Return enriched data
        response = EnrichResponse(**enriched_data)
        logger.info(f"Successfully processed product: {request.product_code}")
        
        return response
        
    except ValueError as e:
        logger.error(f"Validation error: {e}")
        raise HTTPException(status_code=400, detail=str(e))
    
    except Exception as e:
        logger.error(f"Unexpected error during enrichment: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


