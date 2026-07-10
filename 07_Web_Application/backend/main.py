from pathlib import Path
from typing import Literal

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# -------------------------------------------------
# Load the saved KNN pipeline
# -------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent

MODEL_PATH = (
    BASE_DIR
    / "model"
    / "loan_knn_pipeline.joblib"
)

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model file was not found at: {MODEL_PATH}"
    )

loan_model = joblib.load(MODEL_PATH)


# -------------------------------------------------
# Create FastAPI application
# -------------------------------------------------

app = FastAPI(
    title="Loan Approval Prediction API",
    description=(
        "A FastAPI backend that predicts loan approval "
        "using a tuned K-Nearest Neighbors model."
    ),
    version="1.0.0"
)


# Allow the Next.js frontend to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# -------------------------------------------------
# Define the expected applicant information
# -------------------------------------------------

class LoanApplication(BaseModel):

    Gender: Literal["Male", "Female"]

    Married: Literal["Yes", "No"]

    Dependents: Literal["0", "1", "2", "3+"]

    Education: Literal[
        "Graduate",
        "Not Graduate"
    ]

    Self_Employed: Literal["Yes", "No"]

    ApplicantIncome: float = Field(
        ge=0,
        description="Applicant's monthly income"
    )

    CoapplicantIncome: float = Field(
        ge=0,
        description="Coapplicant's monthly income"
    )

    LoanAmount: float = Field(
        gt=0,
        description="Requested loan amount in thousands"
    )

    Loan_Amount_Term: float = Field(
        gt=0,
        description="Loan repayment period in days"
    )

    Credit_History: int = Field(
        ge=0,
        le=1,
        description="1 for good credit history, 0 otherwise"
    )

    Property_Area: Literal[
        "Urban",
        "Semiurban",
        "Rural"
    ]


# -------------------------------------------------
# API routes
# -------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Loan Approval Prediction API is running",
        "documentation": "/docs"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "model_loaded": True
    }


@app.post("/predict")
def predict_loan(application: LoanApplication):

    try:
        # Convert user input into a one-row DataFrame
        applicant_data = pd.DataFrame(
            [application.model_dump()]
        )

        # Make prediction: 1 = Approved, 0 = Rejected
        prediction = int(
            loan_model.predict(applicant_data)[0]
        )

        # Calculate prediction probabilities
        probabilities = loan_model.predict_proba(
            applicant_data
        )[0]

        knn_classes = loan_model.named_steps[
            "knn"
        ].classes_

        probability_mapping = {
            int(class_label): float(probability)
            for class_label, probability
            in zip(knn_classes, probabilities)
        }

        approval_probability = (
            probability_mapping.get(1, 0.0) * 100
        )

        result = (
            "Approved"
            if prediction == 1
            else "Rejected"
        )

        return {
            "prediction": prediction,
            "loan_status": result,
            "approval_probability": round(
                approval_probability,
                2
            )
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )