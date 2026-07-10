# LoanSense â€” KNN Loan Approval Prediction

LoanSense is an end-to-end machine-learning project that predicts whether a loan application is likely to be **Approved** or **Rejected**. It combines a tuned K-Nearest Neighbors classifier with a FastAPI backend and a responsive Next.js frontend.

> This project is for education and demonstration only. Its output is not financial advice or a final lending decision.

## Project objective

- Clean and preprocess the Kaggle Loan Prediction dataset.
- Train and compare KNN classification models.
- Tune `n_neighbors` using cross-validation.
- Evaluate the model using accuracy and confusion matrices.
- Save the complete preprocessing-and-model pipeline.
- Serve real-time predictions through FastAPI.
- Collect applicant details through a Next.js web application.

## Dataset

- Source: Kaggle Loan Prediction Problem Dataset
- Training records: **614**
- Original columns: **13**
- Target: `Loan_Status` (`Y` = Approved, `N` = Rejected)
- Class distribution: **422 Approved**, **192 Rejected**

Important inputs include applicant income, coapplicant income, loan amount, loan term, credit history, education, employment status and property area.

## Preprocessing

1. Removed `Loan_ID` because it is an identifier rather than a predictive feature.
2. Split the labelled data into stratified 80% training and 20% testing sets.
3. Filled missing numerical values using the training-set median.
4. Filled missing categorical values using the training-set mode.
5. One-hot encoded categorical features.
6. Standardized numerical features for distance-based KNN learning.
7. Combined preprocessing and classification in one reusable Scikit-learn pipeline.

## Model results

| Model | k | Training accuracy | Test/CV accuracy |
|---|---:|---:|---:|
| KNN comparison | 3 | 84.11% | 83.74% test |
| Default KNN | 5 | 81.06% | 86.99% test |
| KNN comparison | 7 | 80.45% | 84.55% test |
| Tuned KNN | 19 | â€” | 79.83% cross-validation |
| Final tuned evaluation | 19 | â€” | **85.37% test** |

GridSearchCV selected `k = 19` using five-fold cross-validation. The default model achieved a slightly higher score on this one held-out test split, while the tuned value was selected using performance averaged across multiple validation folds.

### Confusion matrices

- Default KNN (`k=5`): `[[23, 15], [1, 84]]`
- Tuned KNN (`k=19`): `[[21, 17], [1, 84]]`

## Technology stack

- Python, Pandas and NumPy
- Scikit-learn and Joblib
- Matplotlib and Seaborn
- FastAPI and Uvicorn
- Next.js, React and TypeScript
- Google Colab and VS Code

## Project structure

```text
Loan-Approval-Prediction-KNN/
â”œâ”€â”€ 01_Data_Preprocessing/
â”œâ”€â”€ 02_KNN_Model/
â”œâ”€â”€ 04_Hyperparameter_Tuning/
â”œâ”€â”€ 05_Model_Evaluation/
â”œâ”€â”€ 06_Visualization/
â”œâ”€â”€ 07_Web_Application/
â”‚   â”œâ”€â”€ backend/
â”‚   â”‚   â”œâ”€â”€ main.py
â”‚   â”‚   â”œâ”€â”€ requirements.txt
â”‚   â”‚   â””â”€â”€ model/
â”‚   â”‚       â””â”€â”€ loan_knn_pipeline.joblib
â”‚   â””â”€â”€ frontend/
â”‚       â”œâ”€â”€ app/
â”‚       â”‚   â”œâ”€â”€ api/predict/route.ts
â”‚       â”‚   â”œâ”€â”€ page.tsx
â”‚       â”‚   â”œâ”€â”€ layout.tsx
â”‚       â”‚   â””â”€â”€ globals.css
â”‚       â””â”€â”€ package.json
â”œâ”€â”€ dataset/
â”‚   â”œâ”€â”€ train.csv
â”‚   â””â”€â”€ test.csv
â”œâ”€â”€ notebook/
â”‚   â””â”€â”€ Loan_Prediction_KNN.ipynb
â”œâ”€â”€ README.md
â””â”€â”€ .gitignore
```

## Run locally

### 1. Start the FastAPI backend

```powershell
cd 07_Web_Application\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --host 127.0.0.1 --port 8001
```

Backend documentation: `http://127.0.0.1:8001/docs`  
Health endpoint: `http://127.0.0.1:8001/health`

### 2. Start the Next.js frontend

Open a second terminal:

```powershell
cd 07_Web_Application\frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

The browser sends requests to the same-origin Next.js route at `/api/predict`. That route forwards application data to FastAPI at port `8001`.

## Example API request

```json
{
  "Gender": "Male",
  "Married": "Yes",
  "Dependents": "0",
  "Education": "Graduate",
  "Self_Employed": "No",
  "ApplicantIncome": 6000,
  "CoapplicantIncome": 1500,
  "LoanAmount": 150,
  "Loan_Amount_Term": 360,
  "Credit_History": 1,
  "Property_Area": "Semiurban"
}
```

Example response:

```json
{
  "prediction": 1,
  "loan_status": "Approved",
  "approval_probability": 94.74
}
```

`LoanAmount` is recorded in thousands and `Loan_Amount_Term` is recorded in months.

## Web application evidence

- Approved application prediction: `07_Web_Application/task7_06_approved_prediction.png`
- Rejected application prediction: `07_Web_Application/task7_09_rejected_prediction.png`
- Successful API requests: `07_Web_Application/task7_11_api_prediction_logs.png`
- Successful production build: `07_Web_Application/task7_12_frontend_build_success.png`

## Key learning outcomes

- Why feature scaling is essential for KNN.
- How to avoid preprocessing leakage with pipelines.
- How cross-validation gives a stronger basis for hyperparameter selection.
- How to persist an entire preprocessing-and-model pipeline.
- How to connect a machine-learning API to a modern web frontend.

## Author

## Author

**Danish Mumtaz**  
GitHub: [@danishaiflow](https://github.com/danishaiflow)