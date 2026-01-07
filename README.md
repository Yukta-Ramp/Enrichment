# Product Enrichment V2

Clean, production-ready Product Enrichment system with simplified architecture.

## Overview

This system enriches product data using GPT-4o AI and saves results to Excel. It features a clean FastAPI backend and React TypeScript frontend.

## Project Structure

```
Product-Enrichment-V2/
├── backend/          # FastAPI backend
│   ├── app/
│   │   ├── api/      # API endpoints
│   │   ├── core/     # Configuration & prompts
│   │   ├── models/   # Pydantic schemas
│   │   └── services/ # Business logic
│   └── data/         # Excel output
│
└── frontend/         # React + TypeScript frontend
    └── src/
        ├── components/
        ├── services/
        └── types/
```

## Features

### Backend
- GPT-4o powered enrichment
- Predefined category/subcategory taxonomy
- Excel file output with formatting
- Clean separation of concerns
- Type-safe with Pydantic

### Frontend
- Modern React + TypeScript UI
- Real-time enrichment
- Form validation
- Error handling
- Responsive design

## Quick Start

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env and add your OpenAI API key
uvicorn app.main:app --reload --port 8000
```

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

- `POST /api/enrich` - Enrich a product
- `GET /api/health` - Health check
- `GET /docs` - API documentation

## Enrichment Output

The system generates:
1. Short Product Title (8-10 words)
2. Short Description (1-2 sentences)
3. Long Description (1-2 paragraphs)
4. SEO Tags (5-8 keywords)
5. Category (single)
6. Sub Categories (2-4)

All results are automatically saved to `backend/data/enriched_products.xlsx`.

## Technology Stack

- **Backend**: FastAPI, OpenAI GPT-4o, openpyxl, Pydantic
- **Frontend**: React, TypeScript, Vite, Axios
- **AI Model**: GPT-4o (Temperature: 0.3)

## Configuration

### Backend Environment Variables
- `OPENAI_API_KEY` - Your OpenAI API key (required)
- `OPENAI_MODEL` - Model name (default: gpt-4o)
- `OPENAI_TEMPERATURE` - Temperature (default: 0.3)

### Frontend Environment Variables
- `VITE_API_URL` - Backend API URL (default: http://localhost:8000/api)

## License

© 2026 Product Enrichment V2
