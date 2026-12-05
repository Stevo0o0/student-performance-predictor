# Student Performance Predictor

A full-stack machine learning application that predicts a student's academic performance from information entered through a web form. The application combines a React frontend with a FastAPI backend that validates input and uses a trained machine learning model to generate a grade prediction.

## Project Features

- A user-friendly form for entering student, family, academic, support, and lifestyle information.
- Input validation through Pydantic schemas in the backend.
- A prediction API built with FastAPI.
- A saved machine learning model and preprocessing scaler used to generate predictions.
- A results area that displays the predicted grade.

## Technologies Used

**Frontend**
- React
- Vite
- JavaScript
- CSS

**Backend and machine learning**
- Python
- FastAPI
- Pydantic
- pandas
- scikit-learn
- joblib

## Project Structure

```text
student-performance-predictor/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── predictor.py
│   │   └── schemas.py
│   ├── data/
│   │   └── student_performance_processed.csv
│   ├── models/
│   │   └── student_performance_model.pkl
│   └── notebooks/
│       ├── 01_data_exploration.ipynb
│       └── 02_model_training.ipynb
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Running the Application Locally

The frontend and backend run as separate applications. Keep both terminal processes running while using the application.

### 1. Backend setup

From the project root, create and activate a Python virtual environment if you do not already have one.

```bash
python -m venv venv
```

On Windows Git Bash:

```bash
source venv/Scripts/activate
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn pandas scikit-learn joblib
```

Start the API from the project root:

```bash
uvicorn backend.app.main:app --reload
```

The backend will be available at:

- API root: http://127.0.0.1:8000/
- Interactive API documentation: http://127.0.0.1:8000/docs

### 2. Frontend setup

Open a second terminal and move into the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Vite will display the local frontend address in the terminal. By default, it is:

http://localhost:5173/

Open that address in your browser.

## Using the Application

1. Open the frontend in your browser.
2. Complete the student information form.
3. Select **Predict Grade**.
4. The frontend sends the entered information to the backend API.
5. The backend validates the data, applies the model's preprocessing steps, and generates a prediction.
6. The predicted grade is displayed on the page.

Use **Reset Form** to restore the form's default values.

## API

### POST /predict

Accepts student information as a JSON request body and returns a predicted grade.

Example response:

```json
{
  "predicted_grade": 12.5
}
```

The API also provides interactive documentation at `/docs`, where the prediction endpoint can be tested directly.

## Notes

- The saved model artifact is stored in `backend/models/student_performance_model.pkl`.
- The backend loads the saved model and scaler and uses the same feature preparation expected by the trained model.
- The backend currently allows requests from the local Vite development origin, `http://localhost:5173`. Update the CORS configuration when using a different frontend origin or deploying the application.
- This project is an academic demonstration. Predictions are estimates from a machine learning model and should not be treated as definitive assessments of a student's ability.
