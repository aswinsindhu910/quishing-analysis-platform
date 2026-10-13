
from fastapi import FastAPI

# Create the FastAPI application
app = FastAPI(
    title="Quishing Analysis Platform API",
    description="Backend API for QR code and email phishing analysis",
    version="0.1.0"
)


# Health check endpoint
@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Quishing Analysis Backend",
        "version": "0.1.0"
    }

