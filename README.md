
# OncoMetric — Cancer Severity Prediction

A full-stack machine learning web application that predicts numerical cancer severity scores based on five cancer-related risk factors.

Built using Django REST Framework, React, and Linear Regression.

## Project Overview

OncoMetric integrates a trained machine learning model with a full-stack web application. Users can register, log in, generate predictions, and review their previous prediction records through a personalized dashboard.

## Key Features

- User registration and authentication
- JWT-based authentication
- Interactive analytics dashboard
- Machine learning-based severity score prediction
- Prediction history stored in a database
- User profile with registered account details
- Model performance metrics
- Responsive and customized user interface

## Machine Learning Model

**Algorithm:** Linear Regression

**Problem Type:** Regression

**Target Variable:** Target_Severity_Score

### Input Features

| Feature | Range |
|---|---|
| Smoking | 0–10 |
| Genetic Risk | 0–10 |
| Air Pollution | 0–10 |
| Alcohol Use | 0–10 |
| Obesity Level | 0–10 |

### Model Performance

| Evaluation Metric | Value |
|---|---:|
| R² Score | 0.7853 |
| Mean Absolute Error (MAE) | 0.4799 |
| Mean Squared Error (MSE) | 0.3050 |
| Root Mean Squared Error (RMSE) | 0.5523 |
| Test Samples | 10,000 |

The model explains approximately 78.53% of the variance in the target variable on the test dataset.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML & CSS
- Axios
- React Router
- Lucide React

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT
- SQLite

### Machine Learning
- Scikit-learn
- Pandas
- NumPy
- Joblib
- Linear Regression

## System Architecture

User → React Frontend → Django REST API → ML Model

The backend authenticates users, processes input features, generates predictions, and stores prediction records in the database.

## Project Structure

```text
Cancer-Severity-Prediction/
│
├── backend/
│   └── cancer_project/
│       ├── accounts/
│       ├── predictions/
│       ├── cancer_project/
│       ├── model_artifacts/
│       │   ├── cancer_severity_model.pkl
│       │   └── feature_names.pkl
│       └── manage.py
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Predict.jsx
│   │   │   ├── PredictionHistory.jsx
│   │   │   └── Profile.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/accounts/register/ | Register a user |
| POST | /api/accounts/login/ | Authenticate user |
| POST | /api/accounts/token/refresh/ | Refresh access token |
| GET | /api/accounts/profile/ | Retrieve user profile |
| PUT | /api/accounts/profile/ | Update user profile |
| POST | /api/predictions/predict/ | Generate prediction |
| GET | /api/predictions/history/ | Retrieve prediction history |
| GET | /api/predictions/stats/ | Retrieve dashboard statistics |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Cancer-Severity-Prediction
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install the required dependencies using your requirements.txt file.

```bash
pip install -r requirements.txt
```

Navigate to the Django project:

```bash
cd cancer_project
python manage.py migrate
python manage.py runserver
```

Backend URL:
http://127.0.0.1:8000/

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:
http://localhost:5173/

## Application Screenshots

### Login Page
![Login](screenshots/LoginPage.png)
![Registration](screenshots/Registration.png)

### Analytics Dashboard
![Dashboard](screenshots/Dashboard1.png)
![Dashboard](screenshots/Dashboard2.png)

### Prediction Module
![Prediction](screenshots/NewPrediction1.png)
![Prediction](screenshots/NewPrediction2.png)

### Prediction History
![History](screenshots/PredictionHistory.png)

### User Profile
![Profile](screenshots/UserProfile.png)

## System Architecture

![Architecture](screenshots/architecture.png)



## How It Works

1. The user registers and logs into the application.
2. JWT authentication verifies the user.
3. The user enters five risk factor values.
4. The backend passes the inputs to the trained ML model.
5. The model generates a numerical severity score.
6. The prediction is saved in the database.
7. The user can review previous predictions in the history section.

## Future Improvements

- Compare additional regression algorithms
- Add model explainability using SHAP
- Implement automatic JWT token refreshing
- Improve prediction visualization
- Deploy the application to a cloud platform
- Add more comprehensive automated testing

## Disclaimer

This project is developed for educational and research demonstration purposes. The predicted scores are based on patterns learned from the training dataset and are not clinically validated medical assessments. This application should not be used for medical diagnosis or treatment decisions.

## Author

Ayesha Ayub Shaik

B.Tech Computer Science and Engineering

Interested in Artificial Intelligence, Machine Learning, Data Science, and Generative AI.

- GitHub: https://github.com/Ayesha-Ayub-1706
