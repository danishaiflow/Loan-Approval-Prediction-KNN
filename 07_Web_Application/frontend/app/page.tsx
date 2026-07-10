"use client";

import {
  ChangeEvent,
  FormEvent,
  useState,
} from "react";

type LoanFormData = {
  Gender: string;
  Married: string;
  Dependents: string;
  Education: string;
  Self_Employed: string;
  ApplicantIncome: string;
  CoapplicantIncome: string;
  LoanAmount: string;
  Loan_Amount_Term: string;
  Credit_History: string;
  Property_Area: string;
};

type PredictionResult = {
  prediction: number;
  loan_status: "Approved" | "Rejected";
  approval_probability: number;
};

const initialForm: LoanFormData = {
  Gender: "Male",
  Married: "Yes",
  Dependents: "0",
  Education: "Graduate",
  Self_Employed: "No",
  ApplicantIncome: "6000",
  CoapplicantIncome: "1500",
  LoanAmount: "150",
  Loan_Amount_Term: "360",
  Credit_History: "1",
  Property_Area: "Semiurban",
};

export default function Home() {
  const [form, setForm] =
    useState<LoanFormData>(initialForm);

  const [result, setResult] =
    useState<PredictionResult | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    const payload = {
      ...form,
      ApplicantIncome: Number(
        form.ApplicantIncome
      ),
      CoapplicantIncome: Number(
        form.CoapplicantIncome
      ),
      LoanAmount: Number(form.LoanAmount),
      Loan_Amount_Term: Number(
        form.Loan_Amount_Term
      ),
      Credit_History: Number(
        form.Credit_History
      ),
    };

    try {
      const response = await fetch("/api/predict", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(payload),
});
               const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
          responseData.detail ||
            "Prediction request failed."
        );
      }

      setResult(responseData);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to connect to the API."
      );
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setForm(initialForm);
    setResult(null);
    setError("");
  }

  return (
    <main className="page-shell">
      <header className="site-header">
        <div className="brand">
          <div className="brand-mark">K</div>

          <div>
            <p className="brand-name">
              LoanSense
            </p>
            <p className="brand-caption">
              KNN Prediction System
            </p>
          </div>
        </div>

        <div className="model-badge">
          Tuned KNN · k = 19
        </div>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">
            MACHINE LEARNING PROJECT
          </p>

          <h1>
            Check loan approval eligibility
            in seconds.
          </h1>

          <p className="hero-description">
            Enter the applicant&apos;s information.
            The trained K-Nearest Neighbors model
            will return a real-time prediction.
          </p>
        </div>

        <div className="hero-stat">
          <span>Model evaluation</span>
          <strong>85.37%</strong>
          <small>Tuned-model test accuracy</small>
        </div>
      </section>

      <section className="content-grid">
        <form
          className="form-card"
          onSubmit={handleSubmit}
        >
          <div className="card-heading">
            <div>
              <p className="section-number">
                01
              </p>
              <h2>Applicant details</h2>
            </div>

            <button
              type="button"
              className="reset-button"
              onClick={resetForm}
            >
              Reset form
            </button>
          </div>

          <div className="form-grid">
            <label>
              Gender
              <select
                name="Gender"
                value={form.Gender}
                onChange={handleChange}
              >
                <option value="Male">Male</option>
                <option value="Female">
                  Female
                </option>
              </select>
            </label>

            <label>
              Married
              <select
                name="Married"
                value={form.Married}
                onChange={handleChange}
              >
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </label>

            <label>
              Dependents
              <select
                name="Dependents"
                value={form.Dependents}
                onChange={handleChange}
              >
                <option value="0">0</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3+">3+</option>
              </select>
            </label>

            <label>
              Education
              <select
                name="Education"
                value={form.Education}
                onChange={handleChange}
              >
                <option value="Graduate">
                  Graduate
                </option>
                <option value="Not Graduate">
                  Not Graduate
                </option>
              </select>
            </label>

            <label>
              Self-employed
              <select
                name="Self_Employed"
                value={form.Self_Employed}
                onChange={handleChange}
              >
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </label>

            <label>
              Property area
              <select
                name="Property_Area"
                value={form.Property_Area}
                onChange={handleChange}
              >
                <option value="Urban">
                  Urban
                </option>
                <option value="Semiurban">
                  Semiurban
                </option>
                <option value="Rural">
                  Rural
                </option>
              </select>
            </label>

            <label>
              Applicant income
              <input
                type="number"
                name="ApplicantIncome"
                min="0"
                required
                value={form.ApplicantIncome}
                onChange={handleChange}
              />
            </label>

            <label>
              Coapplicant income
              <input
                type="number"
                name="CoapplicantIncome"
                min="0"
                required
                value={form.CoapplicantIncome}
                onChange={handleChange}
              />
            </label>

            <label>
              Loan amount (thousands)
              <input
                type="number"
                name="LoanAmount"
                min="1"
                required
                value={form.LoanAmount}
                onChange={handleChange}
              />
            </label>

            <label>
              Loan term (months)
              <select
                name="Loan_Amount_Term"
                value={form.Loan_Amount_Term}
                onChange={handleChange}
              >
                <option value="360">360</option>
                <option value="180">180</option>
                <option value="120">120</option>
                <option value="84">84</option>
                <option value="60">60</option>
                <option value="36">36</option>
                <option value="12">12</option>
              </select>
            </label>

            <label className="full-width">
              Credit history
              <select
                name="Credit_History"
                value={form.Credit_History}
                onChange={handleChange}
              >
                <option value="1">
                  Good credit history
                </option>
                <option value="0">
                  No credit history
                </option>
              </select>
            </label>
          </div>

          <button
            className="predict-button"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Analyzing application..."
              : "Predict loan status"}
          </button>
        </form>

        <aside className="result-panel">
          <div className="card-heading">
            <div>
              <p className="section-number">
                02
              </p>
              <h2>Prediction result</h2>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <strong>Connection error</strong>
              <p>{error}</p>
            </div>
          )}

          {!result && !error && (
            <div className="empty-result">
              <div className="result-icon">✓</div>
              <h3>Ready for analysis</h3>
              <p>
                Complete the form and select
                “Predict loan status” to receive
                the model&apos;s result.
              </p>
            </div>
          )}

          {result && (
            <div
              className={`prediction-result ${
                result.loan_status === "Approved"
                  ? "approved"
                  : "rejected"
              }`}
              aria-live="polite"
            >
              <p className="result-label">
                MODEL DECISION
              </p>

              <h3>{result.loan_status}</h3>

              <p className="result-description">
                The model predicts that this loan
                application is{" "}
                <strong>
                  {result.loan_status.toLowerCase()}
                </strong>
                .
              </p>

              <div className="probability-row">
                <span>Approval probability</span>
                <strong>
                  {result.approval_probability.toFixed(
                    2
                  )}
                  %
                </strong>
              </div>

              <div className="probability-track">
                <div
                  className="probability-fill"
                  style={{
                    width: `${Math.min(
                      Math.max(
                        result.approval_probability,
                        0
                      ),
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          )}

          <div className="model-details">
            <p>Model information</p>

            <dl>
              <div>
                <dt>Algorithm</dt>
                <dd>K-Nearest Neighbors</dd>
              </div>

              <div>
                <dt>Selected k</dt>
                <dd>19 neighbors</dd>
              </div>

              <div>
                <dt>Preprocessing</dt>
                <dd>
                  Imputation, encoding and scaling
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </section>

      <footer>
        <p>
          Educational machine-learning prediction
          only. This result is not financial advice
          or a final lending decision.
        </p>
      </footer>
    </main>
  );
}