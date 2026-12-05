
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from backend.app.schemas import StudentInput, PredictionResponse
from backend.app.predictor import predict_grade


# Create the FastAPI application
app = FastAPI(
    title="Student Performance Predictor",
    description="API for predicting student academic performance",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://student-performance-predictor-wine.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Root endpoint
@app.get("/")
def home():
    return {"message": "Student Performance Predictor API is running"}


# Prediction endpoint
@app.post("/predict", response_model=PredictionResponse)
def predict(student: StudentInput):
    try:
        student_data = student.model_dump()
        prediction = predict_grade(student_data)

        return {"predicted_grade": prediction}

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
