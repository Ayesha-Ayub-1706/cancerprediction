# 🩺 Cancer Severity Score Prediction

A Machine Learning project that predicts the **Cancer Severity Score** using patient health and lifestyle factors. The project includes data preprocessing, exploratory data analysis (EDA), visualization, feature selection, and a Linear Regression model.

## 📌 Project Overview

This project analyzes a global cancer patient dataset to identify the factors influencing cancer severity. Various visualizations and statistical analyses were performed before building a predictive model.

## 🚀 Features

- Data cleaning and preprocessing
- Exploratory Data Analysis (EDA)
- Correlation analysis
- Data visualization using Matplotlib & Seaborn
- Feature selection
- Linear Regression model
- Model evaluation using:
  - Mean Absolute Error (MAE)
  - Mean Squared Error (MSE)
  - Root Mean Squared Error (RMSE)
  - R² Score

## 📊 Features Used

- Smoking
- Genetic Risk
- Air Pollution
- Alcohol Use
- Obesity Level

### 🎯 Target Variable

- Target Severity Score

## 🛠️ Tech Stack

- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- Jupyter Notebook

## 📂 Project Structure

```
├── Cancerprediction.ipynb
├── global_cancer_patients_2015_2024.csv
└── README.md
```

## 📈 Machine Learning Workflow

1. Load Dataset
2. Data Exploration
3. Handle Missing Values
4. Visualize Data
5. Correlation Analysis
6. Feature Selection
7. Train-Test Split
8. Train Linear Regression Model
9. Evaluate Model Performance

## ▶️ How to Run

1. Clone this repository.
2. Install the required libraries:

```bash
pip install pandas numpy matplotlib seaborn scikit-learn
```

3. Place the dataset (`global_cancer_patients_2015_2024.csv`) in the project folder.
4. Open `Cancerprediction.ipynb` in Jupyter Notebook.
5. Run all cells.

## 📌 Future Improvements

- Try advanced regression models (Random Forest, XGBoost)
- Hyperparameter tuning
- Feature engineering
- Deploy the model using Flask or Streamlit
- Build an interactive web application

## 👩‍💻 Author

**Ayesha Ayub**

---

⭐ If you found this project helpful, consider giving it a star!
